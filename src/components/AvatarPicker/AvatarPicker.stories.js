import React from 'react';
import { View } from 'react-native';
import { AvatarPicker } from './AvatarPicker';

const AvatarPickerMeta = {
  title: 'components/AvatarPicker',
  component: AvatarPicker,
  decorators: [
    Story => (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          marginHorizontal: 24,
        }}>
        <Story />
      </View>
    ),
  ],
};

export default AvatarPickerMeta;

export const Basic = {
  args: {
    onChange: () => {},
    type: 'child',
  },
};

export const Pet = {
  args: {
    onChange: () => {},
    type: 'pet',
  },
};
