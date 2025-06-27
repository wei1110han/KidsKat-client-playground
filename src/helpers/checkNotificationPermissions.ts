import messaging from '@react-native-firebase/messaging';
import notifee, { AuthorizationStatus } from '@notifee/react-native';

export const checkNotificationPermissions = async () => {
  const fcmStatus = await messaging().hasPermission();
  const notifeeSettings = await notifee.getNotificationSettings();
  const notifeeStatus = notifeeSettings.authorizationStatus;

  const isAuthorized =
    fcmStatus === messaging.AuthorizationStatus.AUTHORIZED &&
    notifeeStatus === AuthorizationStatus.AUTHORIZED;

  return isAuthorized;
};
