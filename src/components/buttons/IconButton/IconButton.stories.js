import React from 'react';
import { View } from 'react-native';

import CloseIcon from '@/assets/icons/close.svg';

import { IconButton } from './IconButton';
import palette from '@/themes/palettes/light.palette';

const IconButtonMeta = {
  title: 'components/buttons/IconButton',
  component: IconButton,
  decorators: [
    Story => (
      <View
        style={{
          justifyContent: 'center',
          alignItems: 'center',
          flex: 1,
          marginHorizontal: 24,
        }}>
        <Story />
      </View>
    ),
  ],
};

export default IconButtonMeta;

export const Basic = {
  args: {
    size: 32,
    children: <CloseIcon color={palette.text.default} height={16} width={16} />,
  },
};
