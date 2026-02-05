import { useKeyboardContext } from '@/hooks';
import { useRef, useState, useCallback, useEffect } from 'react';
import { TextInput } from 'react-native';
import { ModalType, Props } from './types';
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
  const [modalType, setModalType] = useState<ModalType>(ModalType.None);

  const handleCloseModal = () => setModalType(ModalType.None);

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
    title,
    buttonTitle,
    setValue,
    handleSubmitNote,
    modalType,
    setModalType,
    handleCloseModal,
  };
};
