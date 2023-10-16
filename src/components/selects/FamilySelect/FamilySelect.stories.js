import React from 'react';
import { Text, View } from 'react-native';
import { FamilySelect } from './FamilySelect';

const FamilySelectMeta = {
  title: 'components/selects/FamilySelect',
  component: FamilySelect,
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

export default FamilySelectMeta;

const family = {
  nickname: 'Test',
  kids: [
    { avatar: 0, birthYear: 2011, id: 11, name: 'Yest', type: 'KID' },
    { avatar: 2, birthYear: 2011, id: 12, name: 'Yest', type: 'KID' },
    { avatar: 2, birthYear: 2011, id: 13, name: 'Yest', type: 'KID' },
    { avatar: 1, birthYear: 2011, id: 14, name: 'Yest', type: 'KID' },
    { avatar: 4, birthYear: 2011, id: 15, name: 'Yest', type: 'KID' },
  ],
};

export const Basic = {
  args: {
    onChange: () => {},
    family,
    selected: [11],
  },
};
