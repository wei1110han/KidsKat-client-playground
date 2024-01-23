import { Typography } from '@/components/base';
import { useMemo, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { getStyles } from './styles';
import { Picker } from './Picker';
import { dateHandler } from '@/lib';
import moment from 'moment';
import { addTimezone, removeTimezone } from '@/helpers';

interface Props {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const DatePicker = ({ onChange, value, error }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  const styles = getStyles(error);

  const date = useMemo(() => {
    return dateHandler.createDate(`${value}T00:00:00Z`);
  }, [value]);

  const formatted = useMemo(() => {
    return date.utc().format('MMM Do');
  }, [date]);

  return (
    <>
      <TouchableOpacity
        onPress={() => setIsOpened(true)}
        activeOpacity={0.6}
        style={styles.wrapper}>
        <Typography type="button">{formatted}</Typography>
      </TouchableOpacity>

      <Picker
        isOpened={isOpened}
        onChange={date => {
          console.log(date.toISOString(), -date.getTimezoneOffset());

          onChange(
            moment(date)
              .utcOffset(date.getTimezoneOffset())
              .format('YYYY-MM-DD'),
          );
        }}
        onClose={() => setIsOpened(false)}
        value={date.add(-new Date().getTimezoneOffset(), 'minutes').utc()}
      />
    </>
  );
};
