import React, { useState } from 'react';
import { View } from 'react-native';
import { PhoneInput } from './PhoneInput';

const PhoneInputMeta = {
  title: 'components/inputs/PhoneInput',
  component: PhoneInput,
  decorators: [
    Story => (
      <View
        style={{
          justifyContent: 'center',
          flex: 1,
          marginHorizontal: 24,
        }}>
        <Story />
      </View>
    ),
  ],
};

export default PhoneInputMeta;

export const Basic = {
  args: {
    value: {
      id: 0,
      number: '',
    },
    onChange: () => {},
  },
};
