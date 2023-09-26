import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { Routes } from './Routes';
import { OPTIONS } from './options';
import {
  ConfirmPhoneScreen,
  SignInScreen,
  SignUpScreen,
  WelcomeScreen,
} from '@/screens';

export type AuthStackParamList = {
  [Routes.WELCOME]: undefined;
  [Routes.SIGN_IN]: undefined;
  [Routes.SIGN_UP]: undefined;
  [Routes.CONFIRM_PHONE]: { phone: string };
};
export interface AuthScreenProps<Route extends keyof AuthStackParamList>
  extends StackScreenProps<AuthStackParamList, Route> {}

const AuthStack = createStackNavigator<AuthStackParamList>();

// SignUpScreen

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
    </AuthStack.Navigator>
  );
};
