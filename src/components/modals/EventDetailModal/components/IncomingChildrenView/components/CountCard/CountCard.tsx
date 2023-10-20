import { Typography } from '@/components/base';
import { View } from 'react-native';
import { styles } from './styles';

interface Props {
  title: string;
  number: number;
  color: string;
}

export const CountCard = ({ color, number, title }: Props) => {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.counter, { backgroundColor: color }]}>
        <Typography color="tertiary" type="headlineMedium">
          {number}
        </Typography>
      </View>
      <Typography type="smallCaption">{title}</Typography>
    </View>
  );
};
