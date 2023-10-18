import { ActionSheetLayout } from '@/components/layouts';
import { useData } from './useData';
import { View } from 'react-native';

import { Container, Loader } from '@/components/base';
import { TypeSelectors } from '@/components/TypeSelectors';
import { EVENT_TITLES } from '@/bus/event';

interface Props {
  visible: boolean;
  onClose: () => void;

  onNext: (id: number) => void;
}

export const CopyFromModal = ({ onClose, onNext, visible }: Props) => {
  const { type, setType, isLoading, items } = useData();

  return (
    <ActionSheetLayout onClose={onClose} title="Copy event" visible={visible}>
      <Container gap="small">
        <TypeSelectors
          idKey="0"
          titleKey="1"
          onSelect={setType}
          selected={type}
          options={Object.entries(EVENT_TITLES)}
        />
      </Container>

      <Loader visible={isLoading} />
    </ActionSheetLayout>
  );
};
