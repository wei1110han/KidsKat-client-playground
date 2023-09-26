import React from 'react';
import { View } from 'react-native';
import { CodeInput } from './CodeInput';

const CodeInputMeta = {
  title: 'components/inputs/CodeInput',
  component: CodeInput,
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

export default CodeInputMeta;

export const Basic = {
  args: {
    onChange: value => {
      console.log(value);
    },
  },
};

export const WithError = {
  args: {
    onChange: value => {
      console.log(value);
    },
    error: 'Error',
  },
};
