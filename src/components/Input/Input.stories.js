import React from 'react';
import {View, Text} from 'react-native';
import {Input} from './Input';

import TickIcon from '@/assets/icons/tick.svg';

const InputMeta = {
  title: 'components/Input',
  component: Input,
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

export default InputMeta;

export const Basic = {
  args: {
    placeholder: 'Example: Will be 30 min late',
  },
};

export const Disabled = {
  args: {
    placeholder: 'Example: Will be 30 min late',
    editable: false,
  },
};

export const WithError = {
  args: {
    value: 'Example: Will be 30 min late',
    error: 'Error description',
  },
};
