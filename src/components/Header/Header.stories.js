import React from 'react';
import { View } from 'react-native';

import BackArrow from '@/assets/icons/back-arrow.svg';

import { Header } from './Header';
import palette from '@/themes/palettes/light.palette';
import { IconButton } from '../buttons/IconButton';

const HeaderMeta = {
  title: 'components/Header',
  component: Header,
  decorators: [
    Story => (
      <View
        style={{
          flex: 1,
          marginHorizontal: 24,
        }}>
        <Story />
      </View>
    ),
  ],
};

export default HeaderMeta;

export const Basic = {
  args: {
    leftIcon: (
      <IconButton size={24}>
        <BackArrow color={palette.text.default} />
      </IconButton>
    ),
    children: 'Test',
  },
};
