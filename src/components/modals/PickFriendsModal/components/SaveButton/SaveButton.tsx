import { Container, PrimaryButton } from '@/components';
import SaveIcon from '@/assets/icons/check-mark.svg';
import { styles } from './styles';
import { FC } from 'react';
import { GapKeys, IconRenderer } from '@/types';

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
  const renderIcon: IconRenderer = (props) => (
    <SaveIcon {...props} height={16} width={16} />
  );

  return (
    <Container gap={gap} style={styles.footer}>
      <PrimaryButton rightIcon={renderIcon} onPress={onPress}>
        {label}
      </PrimaryButton>
    </Container>
  );
};
