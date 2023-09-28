import { Child } from '@/bus/child';
import { ChildScreenProps, Routes } from '@/navigation';
import { useAppDispatch } from '@/store';
import { useNavigation } from '@react-navigation/native';

export const useCreate = () => {
  const dispatch = useAppDispatch();
  const navigation =
    useNavigation<ChildScreenProps<Routes.CHILD_FORM>['navigation']>();

  const onCreate = (data: Child.Form) => {
    console.log(data);
    navigation.navigate(Routes.CHILDREN_LIST);
  };

  return { onCreate };
};
