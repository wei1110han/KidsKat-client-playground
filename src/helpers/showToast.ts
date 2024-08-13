import { FC } from 'react';
import { SvgProps } from 'react-native-svg';
import Toast from 'react-native-toast-message';

interface ToastArgs {
  title: string;
  description?: string;

  type: 'info' | 'error' | 'new_info' | 'confirm';
  position?: 'top' | 'bottom';
  bottomOffset?: number;
  topOffset?: number;
  props?: {
    icon: 'dog' | 'calm_face' | 'excited_face';
    onPressClose?: () => void;
    button?: {
      onPress: () => void;
      text: string;
      rightIcon?: FC<SvgProps>;
    };
  };
  autoHide?: boolean;
}

export const showToast = ({
  title,
  description,
  position = 'bottom',
  autoHide = true,
  ...rest
}: ToastArgs) =>
  Toast.show({
    ...rest,
    position,
    text1: title,
    text2: description,
    autoHide: rest.type === 'info',
  });
