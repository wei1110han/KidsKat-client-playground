import { Typography } from '@/components/base';

import { useMemo, useState } from 'react';
import { TouchableOpacity, View } from 'react-native';

import { getStyles } from './styles';
import { Picker } from './Picker';

import moment from 'moment';

interface Props {
  value: string;
  onChange: (value: string) => void;

  error?: string;

  date: Date;
}

export const TimePicker = ({ value, onChange, error, date: _date }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  const styles = getStyles(error);

  const date = useMemo(
    () => moment(`${_date.toISOString().split('T')[0]}T${value}Z`),
    [value, _date],
  );
  const formatted = useMemo(() => {
    return date.utc().format('hh:mm a');
  }, [date]);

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
          onChange(moment(date).utc().format('HH:mm:ss'));
        }}
        onClose={() => setIsOpened(false)}
        value={useMemo(() => date.toDate(), [date])}
        date={_date}
      />
    </View>
  );
};
