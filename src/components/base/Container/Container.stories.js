import React from 'react';
import { View } from 'react-native';

import { Container } from './Container';
import palette from '@/themes/palettes/light.palette';
import { Typography } from '../Typography';

const ContainerMeta = {
  title: 'components/base/Container',
  component: Container,
  decorators: [
    Story => (
      <View
        style={{
          flex: 1,
        }}>
        <Story />
      </View>
    ),
  ],
};

export default ContainerMeta;

export const Basic = {
  args: {
    children: <Typography>lorem ipsum</Typography>,
  },
};
