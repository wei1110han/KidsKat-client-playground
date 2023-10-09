import React from 'react';
import { View } from 'react-native';

import { ParentCard } from './ParentCard';

const ParentCardMeta = {
  title: 'components/cards/ParentCard',
  component: ParentCard,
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

export default ParentCardMeta;

export const Basic = {
  args: {
    parent: {
      name: 'Test',
    },
  },
};
