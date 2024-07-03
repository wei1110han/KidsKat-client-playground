import { View } from 'react-native';

import { Typography } from '@/components';
import { getStyles } from './styles';

interface Props {
  price: string | number;
}

export const SubscriptionDivider = ({ price }: Props) => {
  const styles = getStyles();
  return (
    <View style={styles.wrapper}>
      <View style={styles.plan}>
        <Typography color="blue" type="largeText">
          Basic
        </Typography>
        <Typography type="smallerLightCaption">free</Typography>
      </View>
      <View style={styles.divider} />
      <View style={styles.plan}>
        <Typography color="pink" type="largeText">
          Unlimited
        </Typography>
        <Typography type="smallerLightCaption">${price} / year</Typography>
      </View>
    </View>
  );
};
