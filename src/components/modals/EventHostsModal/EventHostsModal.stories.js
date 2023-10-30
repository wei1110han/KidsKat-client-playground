import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { EventHostsModal } from './EventHostsModal';

const EventHostsModalMeta = {
  title: 'components/modals/EventHostsModal',
  component: EventHostsModal,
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

          <EventHostsModal
            visible={isOpened}
            onClose={() => setIsOpened(false)}
            kids={[
              {
                avatar: 0,
                birthYear: 2002,
                id: 1,
                name: 'TEST',
                type: 'KID',
              },
              {
                avatar: 2,
                birthYear: 2002,
                id: 2,
                name: 'TEST',
                type: 'KID',
              },
              {
                avatar: 5,
                birthYear: 2002,
                id: 3,
                name: 'TEST',
                type: 'KID',
              },
              {
                avatar: 1,
                birthYear: 2002,
                id: 4,
                name: 'TEST',
                type: 'PET',
              },
            ]}
          />
        </View>
      );
    },
  ],
};

export default EventHostsModalMeta;

export const Basic = {};
