import Toast from 'react-native-toast-message';

interface ToastArgs {
  title: string;
  description: string;

  type: 'info' | 'error';
  position: 'top' | 'bottom';
}

export const showToast = ({ title, description, ...rest }: ToastArgs) =>
  Toast.show({ ...rest, text1: title, text2: description });
