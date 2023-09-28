import React from 'react';
import { View } from 'react-native';
import { Loader } from './Loader';

const LoaderMeta = {
  title: 'components/base/Loader',
  component: Loader,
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

export default LoaderMeta;

export const Basic = {};
