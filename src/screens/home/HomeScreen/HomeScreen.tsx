import { Container } from '@/components';
import React from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ViewToggle } from '../components';
import { TabBar } from '../components/TabBar';
import { getStyles } from './styles';
import { useData } from './useData';

export const HomeScreen = () => {
  const styles = getStyles();
  const { activeTab, setActiveTab, renderTabContent, viewMode, setViewMode } =
    useData();

  return (
    <SafeAreaView style={styles.wrapper} edges={['top']}>
      <Container gap="small">
        <TabBar activeIndex={activeTab} onTabChange={setActiveTab} />
      </Container>
      <View style={styles.content}>{renderTabContent(viewMode)}</View>

      <ViewToggle
        activeTab={activeTab}
        viewMode={viewMode}
        onToggle={setViewMode}
      />
    </SafeAreaView>
  );
};
