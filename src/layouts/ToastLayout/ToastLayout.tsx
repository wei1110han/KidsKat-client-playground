import Toast from 'react-native-toast-message';
import { ConfirmToast, ErrorToast, InfoToast, NewInfoToast } from './toasts';

const config = {
  info: InfoToast,
  error: ErrorToast,
  new_info: NewInfoToast,
  confirm: ConfirmToast,
  success: () => <></>,
};

export const ToastLayout = () => {
  return <Toast config={config} />;
};
