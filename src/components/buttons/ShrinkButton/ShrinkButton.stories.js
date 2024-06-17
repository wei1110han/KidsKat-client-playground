import React from 'react';
import { View } from 'react-native';
import { ShrinkButton } from './ShrinkButton';
import ArrowIcon from '@/assets/icons/arrow-up.svg';

const ShrinkButtonStory = {
  title: 'components/buttons/ShrinkButton',
  component: ShrinkButton,
  args: {
    children: 'Show less',
  },
  decorators: [
    Story => (
      <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <Story />
      </View>
    ),
  ],
};

export default ShrinkButtonStory;

export const Basic = {};

export const WithIcon = {
  args: {
    leftIcon: ArrowIcon,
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
