import Toast from 'react-native-toast-message';
import { ConfirmToast, ErrorToast, InfoToast } from './toasts';
import { View } from 'react-native';

const config = {
  info: InfoToast,
  error: ErrorToast,
  confirm: ConfirmToast,
  success: () => <></>,
};

export const ToastLayout = () => {
  return <Toast config={config} />;
};
