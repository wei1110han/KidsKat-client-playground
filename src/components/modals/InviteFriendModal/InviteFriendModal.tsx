import { Family } from '@/bus/family';
import { Container, ExtendedScrollView } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { Input } from '@/components/inputs';
import { ActionSheetLayout } from '@/components/layouts';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import { useState } from 'react';

interface Props {
  onClose: () => void;
  onCreate: (note: string) => Promise<void>;
  family: Family.Item | null;
}

export const InviteFriendModal = ({ family, onClose, onCreate }: Props) => {
  const [value, setValue] = useState('');

  const onSubmit = () => {
    onCreate(value);
    setValue('');
  };

  return (
    <ActionSheetLayout
      visible={!!family}
      title={`${family?.nickname || ''}'s Family`}
      onClose={onClose}>
      <ExtendedScrollView>
        <Container gap="small">
          <Input
            value={value}
            onChangeText={setValue}
            placeholder="Leave a short note: Hi! It’s Lily from..."
          />
        </Container>
      </ExtendedScrollView>
      <Container gap="small">
        <PrimaryButton
          rightIcon={props => (
            <CheckMarkIcon {...props} width={16} height={16} />
          )}
          onPress={onSubmit}>
          Send
        </PrimaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
