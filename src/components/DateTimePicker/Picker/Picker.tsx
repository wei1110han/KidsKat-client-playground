import { Typography } from '@/components/base';
import moment from 'moment-timezone';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { styles } from './styles';

interface Props {
  value: Date;
  onChange: (date: Date) => void;
}

export const Picker = ({ onChange, value }: Props) => {
  console.log(value);

  return (
    <TouchableOpacity style={styles.wrapper}>
      <Typography type="button">
        {moment(value).format('ddd D h:mm a')}
      </Typography>
    </TouchableOpacity>
  );
};
