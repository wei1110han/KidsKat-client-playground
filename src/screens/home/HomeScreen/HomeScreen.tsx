import {
  TabBar,
  CopilotSteps,
  WalkthroughableView,
  COPILOT_STEPS_ORDER,
} from '@/components';
import { useCallback } from 'react';
import { useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TabView } from 'react-native-tab-view';
import { ViewToggle } from '../components';
import { styles } from './styles';
import { useData } from './useData';

import { RNTabBarProps, RNTabViewProps, IconProps } from '@/types';
import { ROUTES, TAB_COMPONENTS } from './constants';
import { ICON_MAP } from '@/constants';
import { EVENT_COLORS } from '@/bus/event';
import { QuickTourModal } from './components';
import { CopilotStep } from 'react-native-copilot';

const TAB_BAR_OPTIONS: RNTabBarProps['options'] = Object.fromEntries(
  Object.entries(ICON_MAP).map(([key, { Icon, color }]) => [
    key,
    {
      icon: ({ focused, size }: IconProps) => (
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
  const { width } = useWindowDimensions();

  const {
    isQuickTourModalVisible,
    startTour,
    activeTab,
    activeTabIndex,
    setActiveTabIndex,
    viewMode,
    setViewMode,
  } = useData();

  const renderTabBar = (props: RNTabBarProps) => (
    <CopilotStep
      name={CopilotSteps.TABS}
      text={CopilotSteps.TABS}
      order={COPILOT_STEPS_ORDER[CopilotSteps.TABS]}
      children={
        <WalkthroughableView style={styles.tabBar}>
          <TabBar {...props} options={TAB_BAR_OPTIONS} hideTitle />
        </WalkthroughableView>
      }
    />
  );

  const renderScene: RNTabViewProps['renderScene'] = useCallback(
    ({ route }) => {
      const Screen = TAB_COMPONENTS[route.key as keyof typeof TAB_COMPONENTS];

      return Screen ? <Screen viewMode={viewMode} /> : null;
    },
    [viewMode],
  );

  return (
    <SafeAreaView style={styles.wrapper} edges={['top']}>
      <TabView
        swipeEnabled={false}
        navigationState={{ index: activeTabIndex, routes: ROUTES }}
        renderTabBar={renderTabBar}
        renderScene={renderScene}
        onIndexChange={setActiveTabIndex}
        initialLayout={{ width }}
      />

      <ViewToggle
        activeTab={activeTab}
        viewMode={viewMode}
        onToggle={setViewMode}
      />

      <QuickTourModal
        visible={isQuickTourModalVisible}
        onStartTour={startTour}
      />
    </SafeAreaView>
  );
};
