import { View } from 'react-native';
import { styles } from './styles';
import { TourOption as TourOptionType } from '../../types';
import { Typography } from '@/components';

export const TourOption = ({ icon, info }: TourOptionType) => {
  return (
    <View style={styles.wrapper}>
      {icon}
      <Typography style={styles.text}>
        {info.map(({ type, text, color }) => (
          <Typography
            key={text}
            type={type || 'headlineLower'}
            style={{ color }}>
            {text}
          </Typography>
        ))}
      </Typography>
    </View>
  );
};
