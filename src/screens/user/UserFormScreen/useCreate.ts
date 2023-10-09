import { User, userActions } from '@/bus/user';
import { COUNTRY_CODES } from '@/constants';
import { showToast } from '@/layouts';
import { Routes } from '@/navigation';
import { UserScreenProps } from '@/navigation/navigators/client/navigators';
import { useAppDispatch } from '@/store';
import { useNavigation } from '@react-navigation/native';

export const useCreate = () => {
  const dispatch = useAppDispatch();

  const navigation =
    useNavigation<UserScreenProps<Routes.USER_FORM>['navigation']>();

  const onCreate = async ({ phone, ...rest }: User.Form) => {
    const country = COUNTRY_CODES.find(({ id }) => id === phone.id);

    if (!country) return;

    const phoneNumber = `${country.code}${phone.number}`;

    console.log(phone);

    const data = {
      ...rest,
      phone: {
        number: phone.number as string,
        code: country.code,
      },
    };

    const response = await dispatch(userActions.createItemAsync(data)).unwrap();

    if (!response) {
      return navigation.navigate(Routes.CONFIRM_PHONE, { phone: phoneNumber });
    }

    showToast({ title: response.error.message, type: 'error' });
  };

  return { onCreate };
};
