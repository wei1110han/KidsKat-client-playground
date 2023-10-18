import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { EventFormModal } from './EventFormModal';

const EventFormModalMeta = {
  title: 'components/modals/EventFormModal',
  component: EventFormModal,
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

          <EventFormModal
            visible={isOpened}
            onClose={() => setIsOpened(false)}
          />
        </View>
      );
    },
  ],
};

export default EventFormModalMeta;

export const Basic = {};
