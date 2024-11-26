import { Child, childActions } from '@/bus/child';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { ChildScreenProps } from '@/navigation';
import { useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@/navigation/helpers/Routes';

interface Args {
  navigateTo?: keyof typeof Routes;
  isAuth?: boolean;
}

export const useCreate = ({ navigateTo, isAuth }: Args) => {
  const dispatch = useAppDispatch();
  const navigation =
    useNavigation<ChildScreenProps<Routes.CHILD_FORM>['navigation']>();

  const onCreate = async ({ type, age, ...rest }: Child.Form) => {
    const response = await dispatch(
      childActions.createItemAsync({
        ...rest,
        type: type.id,
        birthYear: new Date().getFullYear() - age,
      }),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        props: {
          icon: response.error.isInternalError ? 'dog' : 'excited_face',
        },
      });
    }

    if (navigateTo) {
      isAuth
        ? navigation.reset({
            index: 0,
            routes: [{ name: Routes.CHILDREN_LIST }],
          })
        : navigation.navigate(navigateTo as never);
    } else {
      navigation.goBack();
    }
  };

  return { onCreate };
};
