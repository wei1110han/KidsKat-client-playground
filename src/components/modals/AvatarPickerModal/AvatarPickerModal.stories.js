import React, { useState } from 'react';
import { View } from 'react-native';
import { AvatarPickerModal } from './AvatarPickerModal';

const AvatarPickerModalMeta = {
  title: 'components/modals/AvatarPickerModal',
  component: AvatarPickerModal,
  decorators: [
    Story => (
      <View
        style={{
          justifyContent: 'center',
          flex: 1,
          marginHorizontal: 24,
        }}>
        <Story />
      </View>
    ),
  ],
};

export default AvatarPickerModalMeta;

export const Basic = {
  args: {
    onChange: value => {},
    value: 0,
    onClose: () => {},
    visible: false,
    type: 'child',
  },
};
