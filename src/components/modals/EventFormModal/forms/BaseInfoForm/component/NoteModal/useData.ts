import { useKeyboardContext } from '@/hooks';
import { useRef, useState, useCallback, useEffect, useMemo } from 'react';
import { TextInput } from 'react-native';
import { Props } from './types';

export const useData = ({
  note,
  onChange,
  onClose,
  visible,
  isNoteToHost,
}: Props) => {
  const ref = useRef<TextInput>(null);
  const [value, setValue] = useState(note);
  const [shouldShowInfoModal, setShouldShowInfoModal] = useState(false);

  const { isOpened } = useKeyboardContext();

  const title = useMemo(
    () => (isNoteToHost ? 'Note to host' : 'Note to your guests'),
    [isNoteToHost],
  );

  const buttonTitle = useMemo(
    () => (isNoteToHost ? 'Send' : 'Save'),
    [isNoteToHost],
  );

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
