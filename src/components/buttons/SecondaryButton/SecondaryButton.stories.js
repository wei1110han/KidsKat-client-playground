import React from 'react';
import { View, Text } from 'react-native';
import { SecondaryButton } from './SecondaryButton';

import ChevronIcon from '@/assets/icons/chevron.svg';

const SecondaryButtonMeta = {
  title: 'components/buttons/SecondaryButton',
  component: SecondaryButton,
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

export default SecondaryButtonMeta;

export const Basic = {};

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

export const Small = {
  args: {
    size: 'small',
  },
};
