import { useKeyboardContext } from '@/hooks';
import { useRef, useState, useCallback, useEffect } from 'react';
import { TextInput } from 'react-native';
import { Props } from './types';
import { NOTE_CONFIG } from './constants';

export const useData = ({
  note,
  onChange,
  onClose,
  visible,
  type = 'noteToGuests',
}: Props) => {
  const ref = useRef<TextInput>(null);
  const [value, setValue] = useState(note);
  const [shouldShowInfoModal, setShouldShowInfoModal] = useState(false);

  const { isOpened } = useKeyboardContext();

  const { title, buttonTitle } = NOTE_CONFIG[type];

  const handleSubmitNote = useCallback(() => {
    onChange(value);
    onClose();
  }, [onChange, onClose, value]);

  useEffect(() => {
    setValue(note);
  }, [note]);

  useEffect(() => {
    if (visible) {
      ref.current?.focus();
    }
  }, [visible]);

  useEffect(() => {
    if (!isOpened) {
      onClose();
    }
  }, [isOpened]);

  return {
    ref,
    value,
    shouldShowInfoModal,
    title,
    buttonTitle,
    setValue,
    handleSubmitNote,
    setShouldShowInfoModal,
  };
};
