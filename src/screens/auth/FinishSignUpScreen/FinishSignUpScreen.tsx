import { SafeAreaView, TouchableOpacity, View } from 'react-native';

import Icon from './assets/icon.svg';
import ChevronIcon from '@/assets/icons/chevron.svg';

import {
  Container,
  PrimaryButton,
  SubscriptionDivider,
  Typography,
} from '@/components';
import { styles } from './styles';
import { AuthScreenProps } from '@/navigation';
import { useData } from './useData';

import { Routes } from '@/navigation/helpers/Routes';

export const FinishSignUpScreen = ({
  navigation,
}: AuthScreenProps<Routes.FINISH_SIGN_UP>) => {
  const { wasOnBoarded, subscription } = useData();

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small" style={styles.container}>
        <View style={styles.content}>
          <Typography type="mediumTitle">Your account is ready!</Typography>
          <Icon style={styles.icon} />

          <View style={styles.subscription}>
            <Typography type="bodySemiBold">
              6-month{' '}
              <Typography type="bodyBold" color="pink">
                Unlimited
              </Typography>{' '}
              for free!
            </Typography>

            <TouchableOpacity
              activeOpacity={0.6}
              onPress={() =>
                navigation.reset({
                  index: 1,
                  routes: [
                    { name: Routes.CLIENT_NAVIGATOR },

                    {
                      name: Routes.PROFILE_NAVIGATOR,
                      params: {
                        screen: Routes.SUBSCRIPTION_CONTROL,
                      },
                    },
                  ],
                })
              }>
              <SubscriptionDivider price={subscription?.price} />
            </TouchableOpacity>
          </View>
        </View>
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
              <ChevronIcon {...props} height={16} width={16} />
            )}>
            Start
          </PrimaryButton>
        </View>
      </Container>
    </SafeAreaView>
  );
};
