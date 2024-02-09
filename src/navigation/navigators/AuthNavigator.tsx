import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { OPTIONS } from '../helpers';
import {
  ConfirmPhoneScreen,
  FinishSignUpScreen,
  SignInScreen,
  SignUpScreen,
  WelcomeScreen,
} from '@/screens';
import { ChildNavigator } from './ChildNavigator';
import { AuthFriendNavigator } from './AuthFriendNavigator';
import { Routes } from '../helpers/Routes';

export type AuthStackParamList = {
  [Routes.WELCOME]: undefined;
  [Routes.SIGN_IN]: undefined;
  [Routes.SIGN_UP]: undefined;
  [Routes.CONFIRM_PHONE]: { phone: string; isSignUp?: true; parentId?: number };
  [Routes.CHILD_NAVIGATOR]: { screen: typeof Routes.CHILD_FORM };
  [Routes.AUTH_FRIEND_NAVIGATOR]: undefined;
  [Routes.FINISH_SIGN_UP]: undefined;
  [Routes.ONBOARDING]: undefined;
  [Routes.CLIENT_NAVIGATOR]: undefined;
};
export interface AuthScreenProps<Route extends keyof AuthStackParamList>
  extends StackScreenProps<AuthStackParamList, Route> {}

const AuthStack = createStackNavigator<AuthStackParamList>();

export const AuthNavigator = () => {
  return (
    <AuthStack.Navigator screenOptions={OPTIONS}>
      <AuthStack.Screen name={Routes.WELCOME} component={WelcomeScreen} />
      <AuthStack.Screen name={Routes.SIGN_UP} component={SignUpScreen} />
      <AuthStack.Screen name={Routes.SIGN_IN} component={SignInScreen} />
      <AuthStack.Screen
        name={Routes.CONFIRM_PHONE}
        component={ConfirmPhoneScreen}
      />
      <AuthStack.Screen name={Routes.CHILD_NAVIGATOR}>
        {props => <ChildNavigator {...props} isAuth />}
      </AuthStack.Screen>
      <AuthStack.Screen
        name={Routes.AUTH_FRIEND_NAVIGATOR}
        component={AuthFriendNavigator}
      />
      <AuthStack.Screen
        name={Routes.FINISH_SIGN_UP}
        component={FinishSignUpScreen}
      />
    </AuthStack.Navigator>
  );
};
