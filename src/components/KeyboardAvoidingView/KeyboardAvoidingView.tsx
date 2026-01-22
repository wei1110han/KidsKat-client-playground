import { FC } from 'react';
import {
  KeyboardAvoidingViewProps as RNKeyboardAvoidingViewProps,
  KeyboardAvoidingView as RNKeyboardAvoidingView,
  View,
} from 'react-native';

import { BEHAVIOR, isAndroid } from '@/constants';

const Component = isAndroid ? View : RNKeyboardAvoidingView;

type Props = Omit<RNKeyboardAvoidingViewProps, 'behavior'>;

export const KeyboardAvoidingView: FC<Props> = props => {
  return <Component {...props} behavior={BEHAVIOR} />;
};
