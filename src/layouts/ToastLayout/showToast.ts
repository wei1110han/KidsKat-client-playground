import Toast from 'react-native-toast-message';

interface ToastArgs {
  title: string;
  description?: string;

  type: 'info' | 'error';
  position?: 'top' | 'bottom';
  bottomOffset?: number;
  topOffset?: number;
}

export const showToast = ({
  title,
  description,
  position = 'bottom',
  ...rest
}: ToastArgs) =>
  Toast.show({ ...rest, position, text1: title, text2: description });
