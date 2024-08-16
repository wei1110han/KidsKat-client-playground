import { Family, familyActions, familySelectors } from '@/bus/family';
import { inviteActions } from '@/bus/invite';
import { uiSelectors } from '@/bus/ui';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect, useState } from 'react';
import { Share } from 'react-native';
import { useSelector } from 'react-redux';
import { parse } from 'libphonenumber-js';
import { COUNTRY_CODES } from '@/constants';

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

export const useData = () => {
  const [_value, set_value] = useState('');

  const dispatch = useAppDispatch();

  const [value, setValue] = useState('');
  const [family, setFamily] = useState<Family.Item | null>(null);
  const [wasSent, setWasSent] = useState(false);

  const items = useSelector(familySelectors.getItems);
  const isLoading = useSelector(uiSelectors.getLoading('family'));

  const myFamily = useSelector(familySelectors.getMyDetail);

  const onShare = () => {
    Share.share({
      message:
        'Hi, I found this app called KidsKat to plan playdates! It works really well! Do you want to give it a try? You can connect with me using my phone number.',
      url: 'https://www.kidskat.net/',
    });
  };

  const bootstrap = useCallback(async () => {
    dispatch(familyActions.clearItems());

    if (value) {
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
        return showToast({
          title: response.error.message,
          type: 'error',
        });
      }
      showToast({
        title: 'Request sent',
        type: 'info',
        props: {
          icon: 'dog',
          hasAdditionalMargin: true,
        },
      });
      setWasSent(true);
    }
  };

  return {
    value,
    setValue,
    family,
    setFamily,
    onShare,
    items,
    isLoading,
    onCreate,
    wasSent,
    setWasSent,
    myFamily,
    _value,
    set_value,
  };
};
