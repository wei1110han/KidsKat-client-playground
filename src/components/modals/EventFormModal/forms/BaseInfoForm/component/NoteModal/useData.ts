import { useRef, useState, useCallback, useEffect } from 'react';
import { TextInput } from 'react-native';
import { ModalType, Props } from './types';
import { NOTE_CONFIG } from './constants';
import { useCloseWithKeyboard } from '@/hooks';

export const useData = ({
  note,
  onChange,
  onClose,
  visible,
  type = 'noteToGuests',
}: Props) => {
  const ref = useRef<TextInput>(null);
  const [value, setValue] = useState(note);
  const [modalType, setModalType] = useState<ModalType>(ModalType.None);

  const handleCloseModal = () => setModalType(ModalType.None);
  const closeWithKeyboard = useCloseWithKeyboard(onClose);

  const { title, buttonTitle } = NOTE_CONFIG[type];

  const hasChanged = value?.trim() !== (note ?? '').trim();
  const isSubmitDisabled =
    !hasChanged || (!value?.trim().length && !note?.trim().length);

  const handleSubmitNote = useCallback(() => {
    onChange(value);
    closeWithKeyboard();
  }, [onChange, closeWithKeyboard, value]);

  useEffect(() => {
    setValue(note);
  }, [note]);

  useEffect(() => {
    if (visible) {
      ref.current?.focus();
    }
  }, [visible]);

  return {
    ref,
    value,
    title,
    buttonTitle,
    isSubmitDisabled,
    setValue,
    handleSubmitNote,
    modalType,
    setModalType,
    handleCloseModal,
  };
};
