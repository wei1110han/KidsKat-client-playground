import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { OPTIONS } from '../helpers';
import { ChildFormScreen, ChildrenListScreen } from '@/screens';
import { Routes } from '../helpers/Routes';
import { AuthScreenProps } from './AuthNavigator';

export type ChildStackParamList = {
  [Routes.CHILDREN_LIST]: undefined;
  [Routes.CHILD_FORM]: { id?: number };
  [Routes.FINISH_SIGN_UP]: undefined;
};
export interface ChildScreenProps<Route extends keyof ChildStackParamList>
  extends StackScreenProps<ChildStackParamList, Route> {}

const ChildStack = createStackNavigator<ChildStackParamList>();

interface Props extends AuthScreenProps<Routes.CHILD_NAVIGATOR> {
  isAuth?: boolean;
}

export const ChildNavigator = ({ isAuth }: Props) => {
  return (
    <ChildStack.Navigator screenOptions={OPTIONS}>
      <ChildStack.Screen name={Routes.CHILD_FORM}>
        {props => (
          <ChildFormScreen
            {...props}
            isAuth={isAuth}
            navigateTo="CHILDREN_LIST"
          />
        )}
      </ChildStack.Screen>

      <ChildStack.Screen
        name={Routes.CHILDREN_LIST}
        component={ChildrenListScreen}
      />
    </ChildStack.Navigator>
  );
};
