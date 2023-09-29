import { Family } from '@/bus/family';
import { Container } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { Input } from '@/components/inputs';
import { ActionSheetLayout } from '@/components/layouts';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import { useData } from './useData';

interface Props {
  onClose: () => void;
  family: Family.Item | null;
}

export const InviteFriendModal = ({ family, onClose }: Props) => {
  const { onSubmit, setValue, value } = useData({ family });

  return (
    <ActionSheetLayout
      visible={!!family}
      title={`${family?.nickname || ''}'s Family`}
      onClose={onClose}>
      <Container gap="small">
        <Input
          value={value}
          onChangeText={setValue}
          placeholder="Leave a short note: Hi! It’s Lily from..."
        />

        <PrimaryButton
          rightIcon={props => (
            <CheckMarkIcon {...props} width={16} height={16} />
          )}
          onPress={() => {}}>
          Send
        </PrimaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
