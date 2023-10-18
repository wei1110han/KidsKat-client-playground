import { useEffect, useState } from 'react';
import { useData } from './useData';
import { TypePickerForm, BaseInfoForm } from './forms';
import { Controller } from 'react-hook-form';

interface Props {
  visible: boolean;
  onClose: () => void;
  id?: number;
}

export const EventFormModal = ({ onClose, visible, id }: Props) => {
  const {
    control,
    isValid,
    onSubmit,
    isLoading,
    confirmModalState,
    setConfirmModalState,
  } = useData({
    onClose,
    visible,
    id,
  });
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(visible ? (id ? 2 : 1) : 0);
  }, [visible, id]);

  const isStep = (index: number) => index === step;

  return (
    <>
      <Controller
        name="type"
        control={control}
        render={({ field: { onChange, value } }) => (
          <>
            <TypePickerForm
              onNext={type => {
                onChange(type);
                setStep(2);
              }}
              visible={isStep(1)}
              onClose={onClose}
            />

            <BaseInfoForm
              type={value}
              control={control}
              visible={isStep(2)}
              onClose={() => (id ? onClose : setStep)(1)}
              isValid={isValid}
              onSubmit={onSubmit}
              isLoading={isLoading}
              confirmModalState={confirmModalState}
              setConfirmModalState={setConfirmModalState}
            />
          </>
        )}
      />
    </>
  );
};
