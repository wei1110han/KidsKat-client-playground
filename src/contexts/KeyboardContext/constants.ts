import { isIos } from '@/constants';

export const KEYBOARD_EVENTS = {
  show: isIos ? 'keyboardWillShow' : 'keyboardDidShow',
  hide: isIos ? 'keyboardWillHide' : 'keyboardDidHide',
} as const;
