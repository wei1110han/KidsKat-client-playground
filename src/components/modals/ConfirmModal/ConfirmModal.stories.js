import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { ConfirmModal } from './ConfirmModal';

const ConfirmModalMeta = {
  title: 'components/modals/ConfirmModal',
  component: ConfirmModal,
  decorators: [
    Story => {
      const [isOpened, setIsOpened] = useState(false);

      return (
        <View
          style={{
            justifyContent: 'center',
            flex: 1,
            marginHorizontal: 24,
          }}>
          <Text onPress={() => setIsOpened(true)}>Open</Text>

          <ConfirmModal
            title="Want to cancel?"
            visible={isOpened}
            onClose={() => setIsOpened(false)}
            onSubmit={() => {}}
          />
        </View>
      );
    },
  ],
};

export default ConfirmModalMeta;

export const Basic = {};
