import { User, userActions } from '@/bus/user';
import { COUNTRY_CODES } from '@/constants';
import { showToast } from '@/helpers';

import { UserScreenProps } from '@/navigation/navigators/client/navigators';
import { useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@/navigation/helpers/Routes';
import { isApiError } from '@/guards';

export const useCreate = () => {
  const dispatch = useAppDispatch();

  const navigation =
    useNavigation<UserScreenProps<Routes.USER_FORM>['navigation']>();

  const onCreate = async ({ phone, ...rest }: User.Form) => {
    const country = COUNTRY_CODES.find(({ id }) => id === phone.id);

    if (!country) return;

    const phoneNumber = `${country.code} ${phone.number}`;

    const data = {
      ...rest,
      phoneNumber: `${country.code} ${phone.number?.replace(/\D/g, '') || ''}`,
    };

    const response = await dispatch(userActions.createItemAsync(data)).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        props: {
          icon: response.error.isInternalError ? 'dog' : 'excited_face',
        },
      });
    }

    navigation.navigate(Routes.CONFIRM_PHONE, { phone: phoneNumber });
  };

  return { onCreate };
};
