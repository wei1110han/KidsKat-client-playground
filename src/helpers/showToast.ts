import Toast from 'react-native-toast-message';

interface ToastArgs {
  title: string;
  description?: string;

  type: 'info' | 'error' | 'new_info';
  position?: 'top' | 'bottom';
  bottomOffset?: number;
  topOffset?: number;
  props?: {
    icon: 'dog' | 'calm_face' | 'excited_face';
  };
}

export const showToast = ({
  title,
  description,
  position = 'bottom',
  ...rest
}: ToastArgs) =>
  Toast.show({ ...rest, position, text1: title, text2: description });
