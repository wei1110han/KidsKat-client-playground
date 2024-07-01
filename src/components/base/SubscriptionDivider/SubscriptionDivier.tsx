import { View } from 'react-native';

import { Typography } from '../Typography';
import { getStyles } from './styles';

interface Props {
  price: string | number;
}

export const SubscriptionDivider = ({ price }: Props) => {
  const styles = getStyles();
  return (
    <View style={styles.subscriptionContainer}>
      <View style={styles.subscription}>
        <Typography color="blue" type="largeText">
          Basic
        </Typography>
        <Typography type="smallCaption">free</Typography>
      </View>
      <View style={styles.separator} />
      <View style={styles.subscription}>
        <Typography color="pink" type="largeText">
          Unlimited
        </Typography>
        <Typography type="smallCaption">${price} / year</Typography>
      </View>
    </View>
  );
};
