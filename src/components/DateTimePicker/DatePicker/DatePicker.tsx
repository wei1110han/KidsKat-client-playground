import { Typography } from '@/components/base';
import { format } from 'date-fns';
import { useMemo, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { getStyles } from './styles';
import { Picker } from './Picker';
import { removeTimezone } from '@/helpers';

interface Props {
  value: string;
  onChange: (value: string) => void;
  error?: string;
}

export const DatePicker = ({ onChange, value, error }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  const styles = getStyles(error);

  const date = useMemo(
    () => removeTimezone(new Date(`${value}T00:00:00Z`)),
    [value],
  );

  const formatted = useMemo(() => {
    console.log(value, date.toISOString());

    return format(date, 'MMM do');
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
