import { Typography } from '@/components/base';
import { View } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';

interface Props {
  title: string;
  number: number;
  color: string;
  textColor?: keyof typeof palette.text;
}

export const CountCard = ({
  color,
  number,
  title,
  textColor = 'tertiary',
}: Props) => {
  return (
    <View style={styles.wrapper}>
      <View style={[styles.counter, { backgroundColor: color }]}>
        <Typography color={textColor} type="headlineMedium">
          {number}
        </Typography>
      </View>
      <Typography type="smallCaption">{title}</Typography>
    </View>
  );
};
