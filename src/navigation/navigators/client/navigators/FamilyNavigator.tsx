import { OPTIONS } from '@/navigation/helpers';
import { ChildFormScreen, FamilyDetailScreen } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { HomeScreenProps } from './HomeNavigator';
import { UserNavigator } from './UserNavigator';
import { Routes } from '@/navigation/helpers/Routes';

export type FamilyStackParamList = {
  [Routes.FAMILY_DETAIL]: undefined;
  [Routes.CHILD_FORM]: { id: number };
  [Routes.USER_NAVIGATOR]: { id: number };
};

export interface FamilyScreenProps<Route extends keyof FamilyStackParamList>
  extends StackScreenProps<FamilyStackParamList, Route> {}

const FamilyStack = createStackNavigator<FamilyStackParamList>();

export const FamilyNavigator = ({
  route,
}: HomeScreenProps<Routes.FAMILY_NAVIGATOR>) => {
  return (
    <FamilyStack.Navigator screenOptions={OPTIONS}>
      <FamilyStack.Screen name={Routes.FAMILY_DETAIL}>
        {props => <FamilyDetailScreen {...props} id={route.params.id} />}
      </FamilyStack.Screen>
      <FamilyStack.Screen name={Routes.CHILD_FORM}>
        {props => <ChildFormScreen {...props} navigateTo="FAMILY_DETAIL" />}
      </FamilyStack.Screen>
      <FamilyStack.Screen
        name={Routes.USER_NAVIGATOR}
        component={UserNavigator}
      />
    </FamilyStack.Navigator>
  );
};
