import { Typography } from '@/components/base';
import { format } from 'date-fns';
import { useMemo, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';

import { getStyles } from './styles';
import { Picker } from './Picker';
import { removeTimezone } from '@/helpers';

interface Props {
  value: string;
  onChange: (value: string) => void;
  maxDate?: string;
  minDate?: string;
  error?: string;
}

const makeDateObject = (value: string) => {
  const date = new Date();

  const [hours, minutes, seconds] = value.split(':');

  date.setHours(+hours - date.getTimezoneOffset() / 60, +minutes, +seconds);

  return date;
};

export const TimePicker = ({
  value,
  onChange,
  maxDate,
  minDate,
  error,
}: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  const styles = getStyles(error);

  const date = useMemo(() => makeDateObject(value), [value]);
  const formatted = useMemo(() => {
    return format(date, 'hh:mm aaa');
  }, [date]);

  const maximumDate = useMemo(
    () => (maxDate && makeDateObject(maxDate)) || undefined,
    [],
  );
  const minimumDate = useMemo(
    () => (minDate && makeDateObject(minDate)) || undefined,
    [],
  );

  return (
    <View style={styles.wrapper}>
      <TouchableOpacity
        onPress={() => setIsOpened(true)}
        activeOpacity={0.6}
        style={styles.field}>
        <Typography type="button">{formatted}</Typography>
      </TouchableOpacity>
      <Picker
        isOpened={isOpened}
        onChange={date => {
          const newDate = new Date(date);
          newDate.setHours(
            newDate.getHours() + newDate.getTimezoneOffset() / 60,
          );

          onChange(format(newDate, 'HH:mm:ss'));
        }}
        onClose={() => setIsOpened(false)}
        value={date}
        maximumDate={maximumDate}
        minimumDate={minimumDate}
      />
    </View>
  );
};
