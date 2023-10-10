import React, { useState } from 'react';
import { View } from 'react-native';
import { DateTimePicker } from './DateTimePicker';

const DateTimePickerMeta = {
  title: 'components/DateTimePicker',
  component: DateTimePicker,
  decorators: [
    Story => {
      const [date, time] = new Date().toISOString().split('T');
      const [value, setValue] = useState({
        date,
        endTime: time.split('.')[0],
        startTime: time.split('.')[0],
      });

      return (
        <View
          style={{
            //   alignItems: 'center',
            justifyContent: 'center',
            flex: 1,
            marginHorizontal: 24,
          }}>
          <DateTimePicker value={value} onChange={setValue} />
        </View>
      );
    },
  ],
};

export default DateTimePickerMeta;

export const Basic = {};
