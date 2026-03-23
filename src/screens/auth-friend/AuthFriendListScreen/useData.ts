import { parse } from 'libphonenumber-js';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import { StackNavigationProp } from '@react-navigation/stack';
import { Family, familyActions, familySelectors } from '@/bus/family';
import { inviteActions } from '@/bus/invite';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { share, showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { CLOSE_MODAL_TIMEOUT, COUNTRY_CODES } from '@/constants';
import { Group, groupActions, groupSelectors } from '@/bus/group';
import { AuthFriendStackParamList } from '@/navigation';
import { Routes } from '@/navigation/helpers/Routes';

interface Args {
  navigation: StackNavigationProp<
    AuthFriendStackParamList,
    Routes.AUTH_FRIEND_LIST
  >;
}

const getPhone = (value: string) => {
  const phone = value.replace(/\D/g, '');

  const parsed = parse('+' + phone);

  if (!parsed.country) return { phone };

  const code = COUNTRY_CODES.find(({ country }) => country === parsed.country);

  if (!code) return { phone };

  const startIndex =
    phone.indexOf(code.code.replace(/\D/g, '')) +
    code.code.replace(/\D/g, '').length;

  return {
    code: code.code,
    phone: phone.slice(startIndex),
  };
};

const showErrorToast = (title: string) =>
  showToast({
    title,
    type: 'error',
  });

export const useData = ({ navigation }: Args) => {
  const [_value, set_value] = useState('');

  const dispatch = useAppDispatch();

  const [value, setValue] = useState('');
  const [family, setFamily] = useState<Family.Item | null>(null);
  const [wasSent, setWasSent] = useState(false);

  const items = useSelector(familySelectors.getItems);
  const isLoading = useSelector(uiSelectors.getLoading('family'));

  const detail = useSelector(groupSelectors.getDetail);
  const myFamily = useSelector(familySelectors.getMyDetail);

  const onShare = share;

  const bootstrap = useCallback(async () => {
    dispatch(familyActions.clearItems());
    dispatch(groupActions.clearDetail());

    if (value) {
      if (value.startsWith('#')) {
        const code = Number(value.substring(1));
        await dispatch(groupActions.searchItemAsync({ code })).unwrap();
      }

      const data = getPhone(value);

      if (!data) return;

      const { phone, code } = data;

      const phonesArray = !code
        ? COUNTRY_CODES.filter(
            ({ code }) => getPhone(`${code} ${value}`).code,
          ).map(({ code }) => `${code} ${phone}`)
        : [];

      if (!code && !phonesArray.length) return;

      dispatch(
        familyActions.fetchItemsAsync({
          phoneNumbers: phonesArray.length ? phonesArray : [`${code} ${phone}`],
        }),
      );
    }
  }, [value]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const onCreate = async (note: string) => {
    if (family) {
      const response = await dispatch(
        inviteActions.createItemAsync({
          note,
          friendFamilyId: family.id,
        }),
      ).unwrap();

      setFamily(null);

      if (isApiError(response)) {
        return showErrorToast(response.error.message);
      }

      setWasSent(true);
      setTimeout(() => {
        navigation.goBack();
        setTimeout(() => {
          showToast({
            title: 'Request sent',
            type: 'info',
            props: {
              icon: 'funny_face',
            },
          });
        }, CLOSE_MODAL_TIMEOUT);
      }, CLOSE_MODAL_TIMEOUT);
    }
  };

  const onConnect = async (passcode: number) => {
    if (detail) {
      const response = await dispatch(
        groupActions.joinItemAsync({
          id: detail.id,
          data: {
            passcode,
          },
        }),
      ).unwrap();

      if (isApiError(response)) {
        return showErrorToast(response.error.message);
      }

      dispatch(groupActions.clearDetail());

      showToast({
        title: 'You’re connected to all families in this group.',
        type: 'info',
        props: {
          icon: 'funny_face',
        },
      });

      navigation.reset({
        index: 0,
        routes: [
          {
            name: Routes.FRIEND_LIST as never,
            params: { connectedGroupCode: response.code },
          },
        ],
      });
    }
  };

  const displayedItems: (Group.Item | Family.Item)[] = useMemo(() => {
    if (detail) {
      return [detail];
    }
    return items;
  }, [detail, items]);

  return {
    value,
    setValue,
    family,
    setFamily,
    onShare,
    items: displayedItems,
    isLoading,
    onCreate,
    wasSent,
    setWasSent,
    myFamily,
    _value,
    set_value,
    onConnect,
  };
};
