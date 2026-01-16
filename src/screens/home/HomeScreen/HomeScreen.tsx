import { Container } from '@/components';
import React from 'react';
import { useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { TabView } from 'react-native-tab-view';
import { ViewToggle } from '../components';
import { getStyles } from './styles';
import { useData } from './useData';

export const HomeScreen = () => {
  const styles = getStyles();
  const { width } = useWindowDimensions();
  const {
    activeTabIndex,
    setActiveTabIndex,
    routes,
    renderTabBar,
    renderScene,
    viewMode,
    setViewMode,
    activeTab,
  } = useData();

  return (
    <SafeAreaView style={styles.wrapper} edges={['top']}>
      <Container gap="small" style={styles.tabBarContainer}>
        <TabView
          swipeEnabled={false}
          navigationState={{ index: activeTabIndex, routes }}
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
