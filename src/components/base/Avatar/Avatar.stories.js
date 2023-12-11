import React from 'react';
import { View } from 'react-native';
import { Avatar } from './Avatar';

const AvatarMeta = {
  title: 'components/base/Avatar',
  component: Avatar,
  decorators: [
    Story => (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          marginHorizontal: 24,
        }}>
        <Avatar />
        <Avatar variation={1} />
        <Avatar variation={2} />
        <Avatar variation={3} />
        <Avatar variation={4} />
        <Avatar variation={5} />
        <Avatar variation={6} />
        <Avatar variation={7} />
      </View>
    ),
  ],
};

export default AvatarMeta;

export const Basic = {
  args: {
    onChange: () => {},
  },
};
