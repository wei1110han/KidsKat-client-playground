import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { CreateEventModal } from './CreateEventModal';

const CreateEventModalMeta = {
  title: 'components/modals/CreateEventModal',
  component: CreateEventModal,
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

          <CreateEventModal
            visible={isOpened}
            onClose={() => setIsOpened(false)}
          />
        </View>
      );
    },
  ],
};

export default CreateEventModalMeta;

export const Basic = {};
