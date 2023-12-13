import { Typography } from '@/components/base';
import { format } from 'date-fns';
import { useMemo, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { getStyles } from './styles';
import { Picker } from './Picker';
import { addTimezone } from '@/helpers';

interface Props {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

const makeDateObject = (value: string) => {
  const date = new Date(value);

  date.setHours(date.getHours() - date.getTimezoneOffset() / 60);

  return date;
};

export const DatePicker = ({ onChange, value, error }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  const styles = getStyles(error);

  const date = useMemo(() => makeDateObject(value), [value]);

  const formatted = useMemo(() => {
    return format(addTimezone(date), 'MMM do');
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
        onChange={date => onChange(format(date, 'yyyy-MM-dd'))}
        onClose={() => setIsOpened(false)}
        value={date}
      />
    </>
  );
};
