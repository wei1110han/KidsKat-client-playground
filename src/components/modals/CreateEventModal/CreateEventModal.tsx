import { useEffect, useState } from 'react';
import { useData } from './useData';
import { TypePickerForm } from './forms';
import { Controller } from 'react-hook-form';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export const CreateEventModal = ({ onClose, visible }: Props) => {
  const { control } = useData(visible);
  const [step, setStep] = useState(0);

  useEffect(() => {
    setStep(visible ? 1 : 0);
  }, [visible]);

  const isStep = (index: number) => index === step;

  return (
    <>
      <Controller
        name="type"
        control={control}
        render={({ field: { onChange } }) => (
          <TypePickerForm
            onNext={type => {
              onChange(type);
              setStep(2);
            }}
            visible={isStep(1)}
            onClose={onClose}
          />
        )}
      />
    </>
  );
};
