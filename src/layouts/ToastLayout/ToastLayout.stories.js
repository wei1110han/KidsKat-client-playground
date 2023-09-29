import React from 'react';
import { Text, View } from 'react-native';
import { ToastLayout } from './ToastLayout';
import { showToast } from './showToast';

const ToastLayoutMeta = {
  title: 'layouts/toasts',
  component: ToastLayout,
  decorators: [
    Story => (
      <View
        style={{
          alignItems: 'center',
          justifyContent: 'center',
          flex: 1,
        }}>
        <Text
          onPress={() =>
            showToast({ title: 'Info toast', position: 'bottom', type: 'info' })
          }>
          Info toast
        </Text>

        <Text
          onPress={() =>
            showToast({
              title:
                'Error toast Error toast Error toast  Error toast  Error toast  Error toast  Error toast  ',
              position: 'bottom',
              type: 'error',
            })
          }>
          Error toast
        </Text>

        <ToastLayout />
      </View>
    ),
  ],
};

export default ToastLayoutMeta;

export const Basic = {};
