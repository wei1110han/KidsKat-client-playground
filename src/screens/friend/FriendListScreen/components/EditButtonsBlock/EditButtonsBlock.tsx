import React from 'react';
import EditIcon from '@/assets/icons/edit.svg';
import LogoutIcon from '@/assets/icons/logout.svg';
import { Container, TertiaryButton } from '@/components';
import { styles } from './styles';

interface Props {
  isMine: boolean;
  selectedItem?: 'tag' | 'group' | null;
  onTapOnTag: () => void;
  onTapOnGroup: () => void;
  onTapOnLeaveGroup?: () => void;
}

const EditButtonsBlock = ({
  selectedItem,
  isMine,
  onTapOnTag,
  onTapOnGroup,
  onTapOnLeaveGroup = () => {},
}: Props) => (
  <Container gap="small" style={styles.container}>
    {selectedItem === 'tag' && (
      <TertiaryButton rightIcon={EditIcon} onPress={onTapOnTag}>
        Edit tag
      </TertiaryButton>
    )}
    {selectedItem === 'group' && isMine && (
      <TertiaryButton rightIcon={EditIcon} onPress={onTapOnGroup}>
        Edit group
      </TertiaryButton>
    )}
    {selectedItem === 'group' && !isMine && (
      <TertiaryButton rightIcon={LogoutIcon} onPress={onTapOnLeaveGroup}>
        Leave group
      </TertiaryButton>
    )}
  </Container>
);

export default EditButtonsBlock;
