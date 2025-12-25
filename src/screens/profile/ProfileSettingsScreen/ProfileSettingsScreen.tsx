import {
  ConfirmModal,
  Container,
  Header,
  IconButton,
  MenuCard,
  Typography,
} from '@/components';
import { Linking, TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import TrashIcon from '@/assets/icons/trash.svg';

import palette from '@/themes/palettes/light.palette';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';

import { useData } from './useData';
import { styles } from './styles';
import { useState } from 'react';

import { PRIVACY_POLICY_URL, HOW_TO_DELETE_USER_URL } from '@env';
import { Routes } from '@/navigation/helpers/Routes';
import { useActionMiddleware, useModalState, useSubscription } from '@/hooks';

export const ProfileSettingsScreen = ({
  navigation,
}: ProfileScreenProps<Routes.PROFILE_SETTINGS>) => {
  const { isSubscribed, isCanceled } = useSubscription();

  const { onLogout } = useData();
  const [isOpened, setIsOpened] = useModalState({
    defaultValue: false,
    close: () => false,
  });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small" style={styles.container}>
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Settings
        </Header>

        <View style={styles.content}>
          <View style={styles.options}>
            <MenuCard
              title="Notifications"
              onPress={useActionMiddleware(() =>
                navigation.navigate(Routes.NOTIFICATION_SETTINGS),
              )}
            />
            <MenuCard
              title="Subscription"
              onPress={useActionMiddleware(() => {
                if (isSubscribed && !isCanceled) {
                  return navigation.navigate(Routes.FINISH_SUBSCRIPTION);
                }

                navigation.navigate(Routes.SUBSCRIPTION_CONTROL, {
                  isManaging: false,
                });
              })}
            />
            <MenuCard
              title="Contact us"
              onPress={useActionMiddleware(() =>
                navigation.navigate(Routes.SUPPORT_FORM),
              )}
            />
          </View>

          <TouchableOpacity
            style={styles.signOut}
            activeOpacity={0.6}
            onPress={() => setIsOpened(true)}>
            <Typography type="footnoteMedium">Sign out</Typography>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => Linking.openURL(HOW_TO_DELETE_USER_URL)}
            style={styles.button}>
            <TrashIcon color={palette.text.tertiary} />
            <Typography color="tertiary" type="footnoteMedium">
              Delete account
            </Typography>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}
            style={styles.button}>
            <Typography color="tertiary" type="footnoteMedium">
              Privacy and Terms
            </Typography>
          </TouchableOpacity>
        </View>
      </Container>

      <ConfirmModal
        title="Sign out?"
        onClose={() => setIsOpened(false)}
        onSubmit={onLogout}
        visible={isOpened}
      />
    </SafeAreaView>
  );
};
