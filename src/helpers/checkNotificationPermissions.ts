import { getMessaging, AuthorizationStatus as FirebaseAuthorizationStatus } from '@react-native-firebase/messaging';
import notifee, { AuthorizationStatus } from '@notifee/react-native';

export const checkNotificationPermissions = async () => {
  const fcmStatus = await getMessaging().hasPermission();
  const notifeeSettings = await notifee.getNotificationSettings();
  const notifeeStatus = notifeeSettings.authorizationStatus;

  const isAuthorized =
    fcmStatus === FirebaseAuthorizationStatus.AUTHORIZED &&
    notifeeStatus === AuthorizationStatus.AUTHORIZED;

  return isAuthorized;
};
