import React from 'react';
import { View } from 'react-native';
import { PrimaryButton } from './PrimaryButton';

import ChevronIcon from '@/assets/icons/chevron.svg';

const PrimaryButtonMeta = {
  title: 'components/buttons/Primary',
  component: PrimaryButton,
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

export default PrimaryButtonMeta;

export const Basic = {};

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
