import React from 'react';
import { Text, View } from 'react-native';
import { PrimarySelect } from './PrimarySelect';

const PrimarySelectMeta = {
  title: 'components/selects/PrimarySelect',
  component: PrimarySelect,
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

export default PrimarySelectMeta;

const data = [
  { id: 1, value: 'Text1' },
  { id: 2, value: 'Text2' },
  { id: 3, value: 'Text3' },
  { id: 4, value: 'Text3' },
  { id: 5, value: 'Text3' },
  { id: 6, value: 'Text3' },
  { id: 7, value: 'Text3' },
  { id: 8, value: 'Text3' },
  { id: 9, value: 'Text3' },
  { id: 10, value: 'Text3' },
  { id: 11, value: 'Text3' },
  { id: 12, value: 'Text3' },
  { id: 13, value: 'Text3' },
];

export const Basic = {
  args: {
    onChange: () => {},
    data,

    idKey: 'id',
    selectedId: 0,

    renderTitle: <Text>Kid</Text>,
    renderItem: item => <Text>{item.value}</Text>,
  },
};

export const WightMaxHeight = {
  args: {
    onChange: () => {},
    data,

    idKey: 'id',
    selectedId: 0,

    renderTitle: <Text>Kid</Text>,
    renderItem: item => <Text>{item.value}</Text>,
    maxHeight: 400,
  },
};

export const WithError = {
  args: {
    onChange: () => {},
    data,

    idKey: 'id',
    selectedId: 0,

    renderTitle: <Text>Kid</Text>,
    renderItem: item => <Text>{item.value}</Text>,
    maxHeight: 400,
    error: 'Text error',
  },
};
