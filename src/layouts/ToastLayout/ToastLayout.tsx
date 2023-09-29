import Toast from 'react-native-toast-message';
import { ErrorToast, InfoToast } from './toasts';

const config = {
  info: InfoToast,
  error: ErrorToast,
};

export const ToastLayout = () => {
  return <Toast config={config} />;
};
