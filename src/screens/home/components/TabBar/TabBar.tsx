import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Animated from 'react-native-reanimated';

import { styles } from './styles';
import { useData } from './useData';
import { TabBarProps } from './types';

export function TabBar({ activeIndex, onTabChange }: TabBarProps) {
  const { tabs, tabOrder, handleTabPress, animatedStyle, getIconColor } = useData({
    activeIndex,
    onTabChange,
  });

  return (
    <View style={styles.container}>
      <View style={styles.tabsContainer}>
        <Animated.View style={[styles.tabActiveBackground, animatedStyle]} />
        {tabOrder.map(tabKey => {
          const tab = tabs[tabKey];
          const Icon = tab.icon;
          const color = getIconColor(tabKey);

          return (
            <TouchableOpacity
              key={tabKey}
              style={styles.tab}
              onPress={() => handleTabPress(tabKey)}
              activeOpacity={0.7}>
              <Icon width={24} height={24} color={color} />
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
