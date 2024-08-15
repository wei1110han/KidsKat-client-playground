import { User, userActions } from '@/bus/user';
import { COUNTRY_CODES } from '@/constants';
import { showToast } from '@/helpers';

import { UserScreenProps } from '@/navigation/navigators/client/navigators';
import { useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@/navigation/helpers/Routes';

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

    if (!response) {
      return navigation.navigate(Routes.CONFIRM_PHONE, { phone: phoneNumber });
    }

    //TODO: Add technical error and when user passed an non-unique nickname
    showToast({ title: response.error.message, type: 'error' });
  };

  return { onCreate };
};
