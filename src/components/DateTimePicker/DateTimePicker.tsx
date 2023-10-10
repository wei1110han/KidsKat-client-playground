import { Pressable, View } from 'react-native';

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
  onChange: (value: Props['value']) => void;
}

export const DateTimePicker = ({ value, onChange }: Props) => {
  return (
    <View style={styles.wrapper}>
      <View style={styles.time}>
        <TimePicker
          value={value.startTime}
          maxDate={value.endTime}
          onChange={startTime => {
            onChange({ ...value, startTime });
          }}
        />
        <MinusIcon color={palette.text.default} />
        <TimePicker
          minDate={value.startTime}
          value={value.endTime}
          onChange={endTime => {
            onChange({ ...value, endTime });
          }}
        />
      </View>

      <DatePicker
        onChange={date => onChange({ ...value, date })}
        value={value.date}
      />
    </View>
  );
};
