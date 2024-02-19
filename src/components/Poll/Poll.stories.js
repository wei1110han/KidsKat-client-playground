import React, { useState } from 'react';
import { Text, View } from 'react-native';

import { Poll } from './Poll';

const ITEMS = [
  {
    startDate: '2024-02-09T13:26:04Z',
    endDate: '2024-02-09T13:26:04Z',

    staticDate: 'Sat 6/22',
    staticTimeRange: '01:30 pm - 03:00 pm',

    voted: 1,
    id: 0,
  },
  {
    startDate: '2024-02-09T13:26:04Z',
    endDate: '2024-02-09T13:26:04Z',

    staticDate: 'Sat 6/23',
    staticTimeRange: '01:30 pm - 03:00 pm',

    voted: 2,
    id: 1,
  },
  {
    startDate: '2024-02-09T13:26:04Z',
    endDate: '2024-02-09T13:26:04Z',

    staticDate: 'Sat 6/28',
    staticTimeRange: '04:00 pm - 05:00 pm',

    voted: 3,
    id: 2,
  },
];

const PollMeta = {
  title: 'components/Poll',
  component: Poll,
  decorators: [
    Story => {
      const [selectedOptions, setSelectedOptions] = useState([]);

      return (
        <View
          style={{
            flex: 1,
            marginHorizontal: 24,
          }}>
          <Text>Without handler</Text>
          <Poll items={ITEMS} />

          <Text style={{ marginTop: 32 }}>With handler</Text>
          <Poll
            items={ITEMS}
            onChange={setSelectedOptions}
            selected={selectedOptions}
          />
        </View>
      );
    },
  ],
};

export default PollMeta;

export const Basic = {
  args: {},
};
