import React from 'react';
import { View } from 'react-native';
import { Checkbox } from './Checkbox';

const CheckboxMeta = {
  title: 'components/base/Checkbox',
  component: Checkbox,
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

export default CheckboxMeta;

export const Basic = {
  args: {
    onChange: () => {},
  },
};
export const Checked = {
  args: {
    checked: true,
    onChange: () => {},
  },
};

export const Disabled = {
  args: {
    disabled: true,
    onChange: () => {},
  },
};
