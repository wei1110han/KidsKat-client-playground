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
        <Avatar type={1} />
        <Avatar type={2} />
        <Avatar type={3} />
        <Avatar type={4} />
        <Avatar type={5} />
        <Avatar type={6} />
        <Avatar type={7} />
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
