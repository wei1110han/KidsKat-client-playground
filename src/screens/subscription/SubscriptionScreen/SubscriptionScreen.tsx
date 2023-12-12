import {
  Container,
  Header,
  IconButton,
  PrimaryButton,
  Typography,
} from '@/components';
import { SafeAreaView, View } from 'react-native';
import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import Icon from './assets/icon.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useData } from './useData';
import { useMemo } from 'react';
import { addMonths, format } from 'date-fns';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation';

export const SubscriptionScreen = ({
  navigation,
}: ProfileScreenProps<Routes.SUBSCRIPTION>) => {
  const { family, subscription, onSubscribe } = useData();

  const endDate = useMemo(() => {
    if (!family) return 'Unknown';

    const endDate = addMonths(new Date(family.createdAt), 6);

    return format(endDate, 'LLLL do yyyy');
  }, [family]);

  console.log(subscription);

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Subscription
        </Header>
      </Container>

      <View style={styles.content}>
        <Icon style={styles.icon} />

        <View style={styles.subscription}>
          <Typography type="bodySemiBold">
            {' '}
            ${subscription.price} / year
          </Typography>
          <Typography type="caption" color="tertiary">
            You’re on a{' '}
            <Typography type="caption">6-month free trial</Typography> until{' '}
            {endDate}
          </Typography>
        </View>
      </View>

      <Container gap="small" style={styles.footer}>
        <PrimaryButton onPress={onSubscribe}>Subscribe</PrimaryButton>
      </Container>
    </SafeAreaView>
  );
};
