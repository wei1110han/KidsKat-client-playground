import React from 'react';
import { View } from 'react-native';
import { ColouredButton } from './ColouredButton';

import ChevronIcon from '@/assets/icons/chevron.svg';

const ColouredButtonMeta = {
  title: 'components/buttons/ColouredButton',
  component: ColouredButton,
  args: {
    children: 'Coming',
  },
  decorators: [
    Story => (
      <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <Story />
      </View>
    ),
  ],
};

export default ColouredButtonMeta;

export const Basic = {};

export const Orange = {
  args: {
    color: 'orange',
  },
};

export const Blue = {
  args: {
    color: 'blue',
  },
};

export const Small = {
  args: {
    size: 'small',
  },
};

export const WithIcon = {
  args: {
    rightIcon: ChevronIcon,
  },
};

export const Disabled = {
  args: {
    disabled: true,
  },
};
