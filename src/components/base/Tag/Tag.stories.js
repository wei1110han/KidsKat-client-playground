import React from 'react';
import { View } from 'react-native';
import { Tag } from './Tag';

const TagMeta = {
  title: 'components/base/Tag',
  component: Tag,
  decorators: [
    Story => (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
          marginHorizontal: 24,
        }}>
        <Story />
      </View>
    ),
  ],
};

export default TagMeta;

export const Big = {
  args: {
    children: 'Tag',
    size: 'big',
  },
};
export const BigActive = {
  args: {
    children: 'Tag',
    size: 'big',
    isActive: true,
  },
};
export const BigDisabled = {
  args: {
    children: 'Tag',
    size: 'big',
    disabled: true,
  },
};

export const Small = {
  args: {
    children: 'Tag',
    size: 'small',
  },
};

export const SmallActive = {
  args: {
    children: 'Tag',
    size: 'small',
    isActive: true,
  },
};
export const SmallDisabled = {
  args: {
    children: 'Tag',
    size: 'small',
    disabled: true,
  },
};
