import React from 'react';
import { View } from 'react-native';
import { ShowLessButton } from './ShowLessButton';
import ArrowIcon from '@/assets/icons/arrow-up.svg';

const ShowLessButtonStory = {
  title: 'components/buttons/ShowLessButton',
  component: ShowLessButton,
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

export default ShowLessButtonStory;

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
