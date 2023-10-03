import React from 'react';
import { View } from 'react-native';

import { MenuCard } from './MenuCard';

const MenuCardMeta = {
  title: 'components/cards/MenuCard',
  component: MenuCard,
  decorators: [
    Story => (
      <View
        style={{
          flex: 1,
          marginHorizontal: 24,
        }}>
        <Story />
      </View>
    ),
  ],
};

export default MenuCardMeta;

export const Basic = {
  args: {
    title: 'Test',
    onPress: () => {},
  },
};
