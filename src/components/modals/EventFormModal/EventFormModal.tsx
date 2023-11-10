import { useEffect } from 'react';
import { useData } from './useData';
import { TypePickerForm, BaseInfoForm } from './forms';
import { Controller } from 'react-hook-form';
import { CopyFromModal } from './components';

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
    reset,
    step,
    setStep,
    setDefault,
    handleSubmit,
  } = useData({
    onClose,
    visible,
    id,
  });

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
              onOpenCopy={() => setStep(3)}
            />

            <BaseInfoForm
              type={value}
              control={control}
              visible={isStep(2)}
              onClose={() => {
                (id ? onClose : setStep)(1);
                setDefault();
              }}
              isValid={isValid}
              onSubmit={onSubmit}
              isLoading={isLoading}
              confirmModalState={confirmModalState}
              setConfirmModalState={setConfirmModalState}
            />
            <CopyFromModal
              onClose={() => setStep(1)}
              onNext={form => {
                setStep(2);

                reset(form);
                handleSubmit(() => {})();
              }}
              visible={isStep(3)}
            />
          </>
        )}
      />
    </>
  );
};
