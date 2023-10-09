import { OPTIONS, Routes } from '@/navigation/helpers';
import { FamilyDetailScreen } from '@/screens';
import {
  StackScreenProps,
  createStackNavigator,
} from '@react-navigation/stack';
import { HomeScreenProps } from './HomeNavigator';

export type FamilyStackParamList = {
  [Routes.FAMILY_DETAIL]: undefined;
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
    </FamilyStack.Navigator>
  );
};
