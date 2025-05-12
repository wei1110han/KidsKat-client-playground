import { PickFriendsModal } from '@/components';
import { useEffect, useState } from 'react';
import { CalendarModal } from './modals';
import { Child } from '@/bus/child';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export const FriendsCalendarModal = ({ onClose, visible }: Props) => {
  const [step, setStep] = useState(0);
  const [child, setChild] = useState<Child.Item | null>(null);

  useEffect(() => {
    setStep(visible ? 1 : 0);

    setChild(null);
  }, [visible]);

  return (
    <>
      <PickFriendsModal
        value={[]}
        visible={step === 1}
        onChange={([child]) => {
          setChild(child);
          setStep(2);
        }}
        onClose={onClose}
        single
        title="Select a friend"
        withTags
        withGroups
        onGlobalClose={onClose}
      />

      <CalendarModal visible={step === 2} onClose={onClose} child={child} />
    </>
  );
};
