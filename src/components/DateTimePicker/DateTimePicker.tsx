import { Text, View } from 'react-native';

import MinusIcon from '@/assets/icons/minus.svg';
import palette from '@/themes/palettes/light.palette';
import { TimePicker } from './TimePicker';
import { styles } from './styles';
import { DatePicker } from './DatePicker';
import { dateHandler } from '@/lib';

interface Props {
  value: {
    date: string;
    endTime: string;
    startTime: string;
  };
  error?: string;
  onChange: (value: Props['value']) => void;
}

const makeDate = (time: string) => `2023-12-13T${time}`;

const getSeconds = (time: string) => {
  const [hours, minutes] = time.split(':');

  return +minutes * 60 + +hours * 360;
};

export const DateTimePicker = ({ value, onChange, error }: Props) => {
  const onChangeEndTime = (endTime: string) => {
    const { secondDateIsEarlier } = dateHandler.compare(
      makeDate(endTime),
      makeDate(value.startTime),
    );

    const startTime = secondDateIsEarlier
      ? dateHandler.addHours(makeDate(endTime), -2).format('HH:mm:ss')
      : value.startTime;

    const newEndTime =
      getSeconds(startTime) >= getSeconds(endTime) ? '23:59:59' : endTime;

    onChange({ ...value, startTime, endTime: newEndTime });
  };

  const onChangeStartTime = (startTime: string) => {
    const { secondDateIsPaster } = dateHandler.compare(
      makeDate(startTime),
      makeDate(value.endTime),
    );

    const endTime = secondDateIsPaster
      ? dateHandler.addHours(makeDate(startTime), 2).format('HH:mm:ss')
      : value.endTime;

    const newStartTime =
      getSeconds(startTime) >= getSeconds(endTime) ? '00:00:00' : startTime;

    onChange({ ...value, endTime, startTime: newStartTime });
  };

  return (
    <View>
      <View style={styles.wrapper}>
        <View style={styles.time}>
          <TimePicker
            date={value.date}
            error={error}
            value={value.startTime}
            onChange={onChangeStartTime}
          />
          <MinusIcon color={palette.text.default} />
          <TimePicker
            date={value.date}
            error={error}
            value={value.endTime}
            onChange={onChangeEndTime}
          />
        </View>

        <DatePicker
          error={error}
          onChange={date => onChange({ ...value, date })}
          value={value.date}
        />
      </View>

      {<Text style={styles.error}>{error}</Text>}
    </View>
  );
};
