import React, { useState } from 'react';
import { Text, View } from 'react-native';
import { InviteFriendModal } from './InviteFriendModal';

const InviteFriendModalMeta = {
  title: 'components/modals/InviteFriendModal',
  component: InviteFriendModal,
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

          <InviteFriendModal
            visible={isOpened}
            onClose={() => setIsOpened(false)}
            onCreate={() => {}}
            family={{
              childrenCount: 0,
              petsCount: 0,
              nickname: 'Test',
              status: 'new',
            }}
          />
        </View>
      );
    },
  ],
};

export default InviteFriendModalMeta;

export const Basic = {};
