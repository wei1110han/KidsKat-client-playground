import React from 'react';
import { View } from 'react-native';
import { MultilineInput } from './MultilineInput';
import { Input } from '../Input';

const MultilineInputMeta = {
  title: 'components/inputs/MultilineInput',
  component: MultilineInput,
  decorators: [
    Story => (
      <View
        style={{
          // alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          marginHorizontal: 24,
        }}>
        <Input />
        <Story />
      </View>
    ),
  ],
};

export default MultilineInputMeta;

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
