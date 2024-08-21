import { User, userActions, userSelectors } from '@/bus/user';
import { useAppDispatch } from '@/hooks';
import { useCallback, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

import { parse } from 'libphonenumber-js';
import { COUNTRY_CODES } from '@/constants';
import { showToast } from '@/helpers';
import { UserScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation/helpers/Routes';
import { useNavigation } from '@react-navigation/native';
import { isApiError } from '@/guards';

export const useUpdate = (id: number) => {
  const dispatch = useAppDispatch();

  const detail = useSelector(userSelectors.getDetail);

  const navigation =
    useNavigation<UserScreenProps<Routes.USER_FORM>['navigation']>();

  const bootstrap = useCallback(() => {
    if (id) {
      dispatch(userActions.clearDetail());
      dispatch(userActions.fetchDetailAsync({ id }));
    }
  }, [id]);

  useEffect(() => {
    bootstrap();
  }, [bootstrap]);

  const defaultValues: User.Form | null = useMemo(() => {
    if (!detail) {
      return null;
    }

    const parsed = parse(detail.phoneNumber);
    const phone = detail.phoneNumber.split(' ')[1];

    const country =
      COUNTRY_CODES.find(({ country }) => country === parsed?.country) ||
      COUNTRY_CODES[0];

    return {
      name: detail.name,
      phone: {
        id: country.id,
        number: (phone !== parsed.phone ? phone : parsed.phone) || '',
      },
    };
  }, [detail]);

  const isPhoneWasChanged = (phone: User.Form['phone']) => {
    return (
      phone.id !== defaultValues?.phone.id ||
      phone.number !== defaultValues.phone.number
    );
  };

  const onUpdate = async ({ phone, ...rest }: User.Form) => {
    if (!id) return;
    const country = COUNTRY_CODES.find(({ id }) => id === phone.id);

    const phoneWasChanged = isPhoneWasChanged(phone);

    const data: User.ReqUpdateItem['data'] = phoneWasChanged
      ? {
          ...rest,
          phoneNumber: `${country?.code} ${
            phone.number?.replace(/\D/g, '') || ''
          }`,
        }
      : rest;

    if (!country && phoneWasChanged) return;

    const response = await dispatch(
      userActions.updateItemAsync({
        id,
        data,
      }),
    ).unwrap();

    if (!response) {
      if (phoneWasChanged) {
        const phoneNumber = `${country?.code} ${phone.number}`;

        return navigation.navigate(Routes.CONFIRM_PHONE, {
          phone: phoneNumber,
          parentId: id,
        });
      }

      return navigation.goBack();
    }

    if (isApiError(response)) {
      showToast({
        title: response.error.message,
        type: 'error',
        props: {
          icon: response.error.isInternalError ? 'dog' : 'excited_face',
        },
      });
    }
  };

  return { defaultValues, onUpdate };
};
