import Toast from 'react-native-toast-message';
import { ErrorToast, InfoToast, NewInfoToast } from './toasts';

const config = {
  info: InfoToast,
  error: ErrorToast,
  new_info: NewInfoToast,
};

export const ToastLayout = () => {
  return <Toast config={config} />;
};
