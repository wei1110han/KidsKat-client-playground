import { Routes, OPTIONS } from '@/navigation/helpers';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { StackScreenProps } from '@react-navigation/stack';
import { TABS } from './constants';
import palette from '@/themes/palettes/light.palette';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useConfig } from './useConfig';
import { IconButton } from '@/components';
import { TouchableOpacity } from 'react-native';
import { PlusButton } from './components';

export type ClientTabParamList = {
  [Routes.HOME_NAVIGATOR]: undefined;
  [Routes.CALENDAR_NAVIGATOR]: undefined;
  [Routes.EVENT_CREATE_NAVIGATOR]: undefined;
  [Routes.NOTIFICATION_NAVIGATOR]: undefined;
};
export interface ClientScreenProps<Route extends keyof ClientTabParamList>
  extends StackScreenProps<ClientTabParamList, Route> {}

const ClientTab = createBottomTabNavigator<ClientTabParamList>();

export const ClientNavigator = () => {
  const config = useConfig();

  return (
    <ClientTab.Navigator screenOptions={config}>
      {TABS.map(({ component, icon, name, isAdd }) => (
        <ClientTab.Screen
          options={{
            tabBarIcon: icon,
            tabBarButton: props =>
              isAdd ? (
                <PlusButton {...props} />
              ) : (
                <TouchableOpacity {...props} activeOpacity={0.6} />
              ),
          }}
          key={name}
          name={name}
          component={component}
        />
      ))}
    </ClientTab.Navigator>
  );
};
