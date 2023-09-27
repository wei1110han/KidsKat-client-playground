import React from 'react';
import { View, Text } from 'react-native';
import { TertiaryButton } from './TertiaryButton';

import ChevronIcon from '@/assets/icons/chevron.svg';

const TertiaryButtonMeta = {
  title: 'components/buttons/TertiaryButton',
  component: TertiaryButton,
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

export default TertiaryButtonMeta;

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
