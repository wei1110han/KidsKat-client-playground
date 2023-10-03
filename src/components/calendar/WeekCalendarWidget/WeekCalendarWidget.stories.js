import React, { useState } from 'react';
import { View } from 'react-native';

import { WeekCalendarWidget } from './WeekCalendarWidget';

const WeekCalendarWidgetMeta = {
  title: 'components/calendars/WeekCalendarWidget',
  component: WeekCalendarWidget,
  decorators: [
    Story => {
      const [active, setActive] = useState('');

      return (
        <View
          style={{
            flex: 1,
            marginHorizontal: 24,
          }}>
          <WeekCalendarWidget active={active} setActive={setActive} />
        </View>
      );
    },
  ],
};

export default WeekCalendarWidgetMeta;

export const Basic = {};
