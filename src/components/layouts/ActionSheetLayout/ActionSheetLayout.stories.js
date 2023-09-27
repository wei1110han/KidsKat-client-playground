import React from 'react';
import { View, Text, TextInput } from 'react-native';
import { ActionSheetLayout } from './ActionSheetLayout';

import ChevronIcon from '@/assets/icons/chevron.svg';
import { Container } from '@/components/Container';

const ActionSheetLayoutMeta = {
  title: 'components/layouts/ActionSheetLayout',
  component: ActionSheetLayout,
  args: {
    children: 'Coming',
  },
  decorators: [
    Story => (
      <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
        <Story />
      </View>
    ),
  ],
};

export default ActionSheetLayoutMeta;

export const Basic = {
  args: {
    visible: true,
    title: 'Test',
    children: (
      <Container gap="small">
        <Text>
          adsdad adsdadadsdadadsdadadsdad adsdad adsdad adsdad adsdad
          adsdadadsdadadsdadadsdad adsdad adsdad adsdadadsdadadsdadadsdad adsdad
          adsdad adsdad adsdad adsdad adsdad adsdad adsdad adsdad adsdad adsdad
          adsdad adsdad adsdad adsdad adsdad adsdad adsdad
        </Text>
        <TextInput placeholder="text" />
      </Container>
    ),
  },
};
