import { Text, View } from 'react-native';

import MinusIcon from '@/assets/icons/minus.svg';
import palette from '@/themes/palettes/light.palette';
import { TimePicker } from './TimePicker';
import { styles } from './styles';
import { DatePicker } from './DatePicker';
import { dateHandler } from '@/lib';
import moment from 'moment';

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

export const DateTimePicker = ({ value, onChange, error }: Props) => {
  return (
    <View>
      <View style={styles.wrapper}>
        <View style={styles.time}>
          <TimePicker
            error={error}
            value={value.startTime}
            onChange={startTime => {
              const { secondDateIsPaster } = dateHandler.compare(
                makeDate(startTime),
                makeDate(value.endTime),
              );

              const endTime = secondDateIsPaster
                ? dateHandler
                    .addHours(makeDate(startTime), 2)
                    .format('HH:mm:ss')
                : value.endTime;

              onChange({ ...value, endTime, startTime });
            }}
          />
          <MinusIcon color={palette.text.default} />
          <TimePicker
            error={error}
            value={value.endTime}
            onChange={endTime => {
              const { secondDateIsEarlier } = dateHandler.compare(
                makeDate(endTime),
                makeDate(value.startTime),
              );

              const startTime = secondDateIsEarlier
                ? dateHandler.addHours(makeDate(endTime), -2).format('HH:mm:ss')
                : value.startTime;

              onChange({ ...value, startTime, endTime });
            }}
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
