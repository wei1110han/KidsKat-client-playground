import React from 'react';
import { View } from 'react-native';

import { FamilyCard } from './FamilyCard';

const USER = {
  nickname: 'Spencers',
  kidsCount: 1,
  parentsCount: 2,
  friendshipStatus: 'NEW',
};

const FamilyCardMeta = {
  title: 'components/cards/FamilyCard',
  component: FamilyCard,
  decorators: [
    Story => (
      <View
        style={{
          flex: 1,
          marginHorizontal: 24,
          gap: 16,
        }}>
        <FamilyCard family={USER} />
        <FamilyCard family={USER} />
        <FamilyCard family={USER} />
        <FamilyCard family={USER} />
      </View>
    ),
  ],
};

export default FamilyCardMeta;

export const Basic = {};
