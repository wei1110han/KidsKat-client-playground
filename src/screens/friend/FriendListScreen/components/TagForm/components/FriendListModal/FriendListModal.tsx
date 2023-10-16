import { ActionSheetLayout } from '@/components';
import { useData } from './useData';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export const FriendListModal = ({ onClose, visible }: Props) => {
  const {} = useData();

  return (
    <ActionSheetLayout
      visible={visible}
      onClose={onClose}
      title="Tag friends"></ActionSheetLayout>
  );
};
