import React from 'react';
import { View } from 'react-native';

import { PersonCard } from './PersonCard';

const PersonCardMeta = {
  title: 'components/cards/PersonCard',
  component: PersonCard,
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

export default PersonCardMeta;

export const Basic = {
  args: {
    person: {
      title: 'Test',
    },
    onPress: () => {},
  },
};

export const WithAvatar = {
  args: {
    person: {
      title: 'Test',
      avatar: {
        type: 'KID',
        variant: 1,
      },
    },
    onPress: () => {},
  },
};

export const Active = {
  args: {
    person: {
      title: 'Test',
      avatar: {
        type: 'KID',
        variant: 1,
      },
    },
    isActive: true,
    onPress: () => {},
  },
};
