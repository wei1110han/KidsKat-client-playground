import { Routes } from '@/navigation';
import { UserScreenProps } from '@/navigation/navigators/client/navigators';
import { SafeAreaView } from 'react-native';

interface Props extends UserScreenProps<Routes.USER_FORM> {
  id: number;
}

export const UserForm = ({ id, navigation, route }: Props) => {
  return <SafeAreaView></SafeAreaView>;
};
