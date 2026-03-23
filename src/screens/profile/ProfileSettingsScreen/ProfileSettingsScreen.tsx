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

import Config from 'react-native-config';
import DeviceInfo from 'react-native-device-info';
import { Routes } from '@/navigation/helpers/Routes';
import { useActionMiddleware, useModalState, useSubscription } from '@/hooks';
import { OPACITY } from '@/constants';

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
            activeOpacity={OPACITY.ACTIVE}
            onPress={() => setIsOpened(true)}>
            <Typography type="footnoteMedium">Sign out</Typography>
          </TouchableOpacity>
        </View>

        <View style={styles.footer}>
          <TouchableOpacity
            activeOpacity={OPACITY.ACTIVE}
            onPress={() => Linking.openURL(Config.HOW_TO_DELETE_USER_URL)}
            style={styles.button}>
            <TrashIcon color={palette.text.tertiary} />
            <Typography color="tertiary" type="footnoteMedium">
              Delete account
            </Typography>
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={OPACITY.ACTIVE}
            onPress={() => Linking.openURL(Config.PRIVACY_POLICY_URL)}
            style={styles.button}>
            <Typography color="tertiary" type="footnoteMedium">
              Privacy and Terms
            </Typography>
          </TouchableOpacity>
        </View>

        <Typography type="smallCaption" color="tertiary" style={styles.version}>
          v{DeviceInfo.getVersion()} ({DeviceInfo.getBuildNumber()})
        </Typography>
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
