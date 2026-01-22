import { Container, PrimaryButton } from '@/components';
import SaveIcon from '@/assets/icons/check-mark.svg';
import { styles } from './styles';
import { FC } from 'react';

interface Props {
  onPress: () => void;
}

export const SaveButton: FC<Props> = ({ onPress }) => {
  return (
    <Container gap="small" style={styles.footer}>
      <PrimaryButton
        rightIcon={props => <SaveIcon {...props} height={16} width={16} />}
        onPress={onPress}>
        Save
      </PrimaryButton>
    </Container>
  );
};
