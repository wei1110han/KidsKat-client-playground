import React from 'react';
import {View, Text} from 'react-native';
import {Button} from './Button';

import TickIcon from '@/assets/icons/tick.svg';

const ButtonMeta = {
  title: 'components/Button',
  component: Button,
  args: {
    children: 'Coming',
  },
  decorators: [
    Story => (
      <View style={{alignItems: 'center', justifyContent: 'center', flex: 1}}>
        <Story />
      </View>
    ),
  ],
};

export default ButtonMeta;

export const Basic = {};

export const WithIcon = {
  args: {
    rightIcon: TickIcon,
  },
};

export const Disabled = {
  args: {
    disabled: true,
  },
};
