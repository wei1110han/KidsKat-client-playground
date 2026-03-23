import { useData } from './useData';
import { TypePickerForm, BaseInfoForm } from './forms';
import { Controller } from 'react-hook-form';

import { Event } from '@/bus/event';
import { useEffect } from 'react';
import { getFormDate } from './helpers';

interface Props {
  visible: boolean;

  onClose: (id: number) => void;
  onGlobalClose?: () => void;

  id?: number;

  copyFrom?: Event.Detail;
  initialType?: Event.Types;
}

export const EventFormModal = ({
  onClose,
  visible,
  id,
  copyFrom,
  onGlobalClose,
  initialType,
}: Props) => {
  const {
    control,
    isValid,
    onSubmit,
    isLoading,
    confirmModalState,
    setConfirmModalState,
    notifyModalVisible,
    onNotifyChoice,
    onNotifyDismiss,
    reset,
    step,
    setStep,
    setDefault,
    watch,
    getValues,
    trigger,
    isDirty,
  } = useData({
    onClose,
    onGlobalClose,
    visible,
    id,
    initialType,
  });

  const isStep = (index: number) => index === step;

  useEffect(() => {
    if (copyFrom) {
      const form: Event.Form = {
        date: getFormDate(copyFrom.startDate, copyFrom.endDate),
        hostKids: copyFrom.hostKids.map(({ id }) => id),
        location: copyFrom.location,
        note: copyFrom.note,
        type: copyFrom.type,
        capacity: copyFrom.capacity || 0,
        guestKids: copyFrom.guestKids || [],
        eventIcon: copyFrom.eventIcon,
        emails: copyFrom.eventEmailInvitations.map(({ email, id }) => ({
          value: email,
          id,
        })),
      };

      reset(form);

      setStep(2);
    }
  }, [copyFrom]);

  return (
    <>
      <Controller
        name="type"
        control={control}
        render={({ field: { onChange, value } }) => (
          <>
            <TypePickerForm
              onNext={(type) => {
                onChange(type);
                setStep(2);
              }}
              visible={isStep(1)}
              onClose={() => onClose(0)}
              onOpenCopy={() => setStep(3)}
            />
            {value && (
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
                notifyModalVisible={notifyModalVisible}
                onNotifyChoice={onNotifyChoice}
                onNotifyDismiss={onNotifyDismiss}
                watch={watch}
                getValues={getValues}
                trigger={trigger}
                onGlobalClose={onGlobalClose}
                id={id}
                isDirty={isDirty}
              />
            )}
          </>
        )}
      />
    </>
  );
};
