import { OPTIONS } from '@/navigation/helpers';
import {
  ChildFormScreen,
  FamilyDetailScreen,
  FamilyNicknameFormScreen,
} from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { HomeScreenProps } from './HomeNavigator';
import { UserNavigator } from './UserNavigator';
import { Routes } from '@/navigation/helpers/Routes';
import { useEffect } from 'react';

export type FamilyStackParamList = {
  [Routes.FAMILY_DETAIL]: undefined;
  [Routes.CHILD_FORM]: { id: number };
  [Routes.USER_NAVIGATOR]: { id: number };
  [Routes.FAMILY_NICKNAME_FORM]: undefined;
};

export interface FamilyScreenProps<Route extends keyof FamilyStackParamList>
  extends StackScreenProps<FamilyStackParamList, Route> {}

const FamilyStack = createStackNavigator<FamilyStackParamList>();

export const FamilyNavigator = ({
  route,
  navigation,
}: HomeScreenProps<Routes.FAMILY_NAVIGATOR>) => {
  useEffect(() => {
    if (route.params?.isChildFirst) {
      (navigation.push as any)(Routes.CHILD_FORM as never);
    }
  }, [route.params?.isChildFirst]);

  return (
    <FamilyStack.Navigator screenOptions={OPTIONS}>
      <FamilyStack.Screen name={Routes.FAMILY_DETAIL}>
        {props => <FamilyDetailScreen {...props} id={route.params?.id || 0} />}
      </FamilyStack.Screen>
      <FamilyStack.Screen name={Routes.CHILD_FORM}>
        {props => <ChildFormScreen {...props} />}
      </FamilyStack.Screen>
      <FamilyStack.Screen
        name={Routes.USER_NAVIGATOR}
        component={UserNavigator}
      />
      <FamilyStack.Screen
        name={Routes.FAMILY_NICKNAME_FORM}
        component={FamilyNicknameFormScreen}
      />
    </FamilyStack.Navigator>
  );
};
