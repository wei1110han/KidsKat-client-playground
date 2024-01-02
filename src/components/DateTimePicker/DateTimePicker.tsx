import { Text, View } from 'react-native';

import MinusIcon from '@/assets/icons/minus.svg';
import palette from '@/themes/palettes/light.palette';
import { TimePicker } from './TimePicker';
import { styles } from './styles';
import { DatePicker } from './DatePicker';
import { addHours, compareAsc, format } from 'date-fns';
import { removeTimezone } from '@/helpers';

interface Props {
  value: {
    date: string;
    endTime: string;
    startTime: string;
  };
  error?: string;
  onChange: (value: Props['value']) => void;
}

const compare = (startTime: string, endTime: string) => {
  const startDate = removeTimezone(new Date(`2023-12-13T${startTime}`));
  const endDate = removeTimezone(new Date(`2023-12-13T${endTime}`));

  return compareAsc(startDate, endDate);
};

const addHourAmount = (time: string, amount: number) => {
  const date = removeTimezone(new Date(`2023-12-13T${time}Z`));

  const newDate = addHours(date, amount);

  return format(newDate, 'HH:mm:ss');
};

export const DateTimePicker = ({ value, onChange, error }: Props) => {
  return (
    <View>
      <View style={styles.wrapper}>
        <View style={styles.time}>
          <TimePicker
            error={error}
            value={value.startTime}
            onChange={startTime => {
              const endTime =
                compare(startTime, value.endTime) === 1
                  ? addHourAmount(startTime, 2)
                  : value.endTime;

              onChange({ ...value, endTime, startTime });
            }}
          />
          <MinusIcon color={palette.text.default} />
          <TimePicker
            error={error}
            value={value.endTime}
            onChange={endTime => {
              const startTime =
                compare(value.startTime, endTime) === 1
                  ? addHourAmount(endTime, -2)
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
