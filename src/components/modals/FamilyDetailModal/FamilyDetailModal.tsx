import { FamilyDetail } from '@/components/FamilyDetail';
import { ActionSheetLayout } from '@/components/layouts';
import { useData } from './useData';

interface Props {
  id: number;
  visible: boolean;
  onClose: () => void;
}

export const FamilyDetailModal = ({ id, ...rest }: Props) => {
  const { family, isLoading } = useData();

  return (
    <ActionSheetLayout
      {...rest}
      title={family?.nickname || ''}
      isLoading={isLoading}>
      <FamilyDetail style={{ flex: 0 }} id={id} renderNickname={<></>} />
    </ActionSheetLayout>
  );
};
