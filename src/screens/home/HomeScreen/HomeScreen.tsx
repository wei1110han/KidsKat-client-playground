import { Container, TabBar } from '@/components';
import { useCallback } from 'react';
import { useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TabView } from 'react-native-tab-view';
import { ViewToggle } from '../components';
import { getStyles } from './styles';
import { useData } from './useData';

import { RNTabBarProps, RNTabViewProps } from '@/types';
import { ROUTES, TAB_COMPONENTS, TAB_ICON_MAP } from './constants';
import { EVENT_COLORS } from '@/bus/event';

const TAB_BAR_OPTIONS: RNTabBarProps['options'] = Object.fromEntries(
  Object.entries(TAB_ICON_MAP).map(([key, { Icon, color }]) => [
    key,
    {
      icon: ({ focused, size }: { focused: boolean; size: number }) => (
        <Icon
          width={size}
          height={size}
          color={focused ? color : EVENT_COLORS.INACTIVE}
        />
      ),
    },
  ]),
);

export const HomeScreen = () => {
  const styles = getStyles();
  const { width } = useWindowDimensions();

  const {
    activeTabIndex,
    setActiveTabIndex,
    viewMode,
    setViewMode,
    activeTab,
  } = useData();

  const renderTabBar: RNTabViewProps['renderTabBar'] = (
    props: RNTabBarProps,
  ) => <TabBar {...props} options={TAB_BAR_OPTIONS} hideTitle />;

  const renderScene: RNTabViewProps['renderScene'] = useCallback(
    ({ route }) => {
      const Screen = TAB_COMPONENTS[route.key as keyof typeof TAB_COMPONENTS];

      return Screen ? <Screen viewMode={viewMode} /> : null;
    },
    [viewMode],
  );

  return (
    <SafeAreaView style={styles.wrapper} edges={['top']}>
      <Container gap="small" style={styles.tabBarContainer}>
        <TabView
          swipeEnabled={false}
          navigationState={{ index: activeTabIndex, routes: ROUTES }}
          renderTabBar={renderTabBar}
          renderScene={renderScene}
          onIndexChange={setActiveTabIndex}
          initialLayout={{ width }}
        />
      </Container>

      <ViewToggle
        activeTab={activeTab}
        viewMode={viewMode}
        onToggle={setViewMode}
      />
    </SafeAreaView>
  );
};
