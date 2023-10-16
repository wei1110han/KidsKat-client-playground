import { Text, View } from 'react-native';

import MinusIcon from '@/assets/icons/minus.svg';
import palette from '@/themes/palettes/light.palette';
import { TimePicker } from './TimePicker';
import { styles } from './styles';
import { DatePicker } from './DatePicker';

interface Props {
  value: {
    date: string;
    endTime: string;
    startTime: string;
  };
  error?: string;
  onChange: (value: Props['value']) => void;
}

export const DateTimePicker = ({ value, onChange, error }: Props) => {
  return (
    <View>
      <View style={styles.wrapper}>
        <View style={styles.time}>
          <TimePicker
            error={error}
            value={value.startTime}
            maxDate={value.endTime}
            onChange={startTime => {
              onChange({ ...value, startTime });
            }}
          />
          <MinusIcon color={palette.text.default} />
          <TimePicker
            error={error}
            minDate={value.startTime}
            value={value.endTime}
            onChange={endTime => {
              onChange({ ...value, endTime });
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
