import { Linking, SafeAreaView, TouchableOpacity, View } from 'react-native';

import Icon from './assets/icon.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';

import { Container, PrimaryButton, Typography } from '@/components';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';
import { AuthScreenProps } from '@/navigation';
import { useData } from './useData';
import { useMemo } from 'react';
import { format } from 'date-fns';

import { SUBSCRIPTION_POLICY_URL } from '@env';
import { Routes } from '@/navigation/helpers/Routes';

export const FinishSignUpScreen = ({
  navigation,
}: AuthScreenProps<Routes.FINISH_SIGN_UP>) => {
  const { user, wasOnBoarded } = useData();

  const endDate = useMemo(() => {
    if (!user?.family.subscription?.endOfTrial) return 'Unknown';

    return format(
      new Date(user.family.subscription?.endOfTrial),
      'LLLL do yyyy',
    );
  }, [user]);

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small" style={styles.container}>
        <View style={styles.content}>
          <Typography type="mediumTitle">Your account is ready!</Typography>
          <Icon style={styles.icon} />

          <View style={styles.subscription}>
            <Typography type="bodySemiBold">$9.99 / year</Typography>
            <Typography type="caption" color="tertiary">
              You’re on a{' '}
              <Typography type="caption">6-month free trial</Typography> until{' '}
              {endDate}
            </Typography>
          </View>
        </View>
        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => Linking.openURL(SUBSCRIPTION_POLICY_URL)}
          style={styles.select}>
          <Typography type="button">Subscription Policy</Typography>

          <ArrowIcon color={palette.text.default} />
        </TouchableOpacity>
        <View style={styles.footer}>
          <PrimaryButton
            onPress={() => {
              if (!wasOnBoarded) {
                return navigation.navigate(Routes.ONBOARDING);
              }

              navigation.reset({
                index: 0,
                routes: [{ name: Routes.CLIENT_NAVIGATOR }],
              });
            }}
            rightIcon={props => (
              <CheckMarkIcon {...props} height={16} width={16} />
            )}>
            Got it
          </PrimaryButton>
        </View>
      </Container>
    </SafeAreaView>
  );
};
