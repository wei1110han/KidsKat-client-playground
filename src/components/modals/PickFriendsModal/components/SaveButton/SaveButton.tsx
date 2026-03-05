import { Container, PrimaryButton } from '@/components';
import SaveIcon from '@/assets/icons/check-mark.svg';
import { styles } from './styles';
import { FC } from 'react';
import { GapKeys } from '@/types';

interface Props {
  onPress: () => void;
  label?: string;
  gap?: GapKeys;
}

export const SaveButton: FC<Props> = ({
  onPress,
  label = 'Save',
  gap = 'small',
}) => {
  return (
    <Container gap={gap} style={styles.footer}>
      <PrimaryButton
        rightIcon={(props) => <SaveIcon {...props} height={16} width={16} />}
        onPress={onPress}>
        {label}
      </PrimaryButton>
    </Container>
  );
};
