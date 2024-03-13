import { Typography } from '@/components/base';
import { useMemo, useState } from 'react';
import { TouchableOpacity } from 'react-native';
import { getStyles } from './styles';
import { Picker } from './Picker';
import { dateHandler } from '@/lib';
import moment from 'moment';

interface Props {
  value: Date;
  onChange: (value: Date) => void;
  error?: string;
}

export const DatePicker = ({ onChange, value, error }: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  const styles = getStyles(error);

  const formatted = useMemo(() => {
    return moment(value).utc().format('MMM Do');
  }, [value]);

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
        onChange={onChange}
        onClose={() => setIsOpened(false)}
        value={value}
      />
    </>
  );
};
