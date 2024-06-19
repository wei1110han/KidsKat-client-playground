import { useData } from './useData';
import { TypePickerForm, BaseInfoForm } from './forms';
import { Controller } from 'react-hook-form';
import { CopyFromModal } from './components';

interface Props {
  visible: boolean;
  onClose: (id: number) => void;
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
    date,
    inviteIcon,
    watch,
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
              onClose={() => onClose(0)}
              onOpenCopy={() => setStep(3)}
            />
            <CopyFromModal
              onClose={() => onClose(0)}
              onNext={form => {
                setStep(2);

                reset({ ...form, date });
                handleSubmit(() => {})();
              }}
              visible={isStep(3)}
            />
            <BaseInfoForm
              type={value}
              control={control}
              visible={isStep(2)}
              onClose={() => {
                onClose(0);
                setDefault();
              }}
              isValid={isValid}
              onSubmit={onSubmit}
              isLoading={isLoading}
              confirmModalState={confirmModalState}
              setConfirmModalState={setConfirmModalState}
              inviteIcon={inviteIcon}
              watch={watch}
            />
          </>
        )}
      />
    </>
  );
};
