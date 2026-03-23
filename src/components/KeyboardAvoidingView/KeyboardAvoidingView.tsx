import { FC } from 'react';
import {
  KeyboardAvoidingView as KCKeyboardAvoidingView,
  KeyboardAvoidingViewProps,
} from 'react-native-keyboard-controller';

import { BEHAVIOR } from '@/constants';

type Props = Omit<KeyboardAvoidingViewProps, 'behavior'>;

export const KeyboardAvoidingView: FC<Props> = props => {
  return <KCKeyboardAvoidingView {...props} behavior={BEHAVIOR} />;
};
