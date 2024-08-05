import { Container, Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { View } from 'react-native';
import { styles } from './styles';

interface Props {
  visible: boolean;
  onClose: () => void;

  children: string;
}

export const LocationModal = ({ children, ...rest }: Props) => {
  return (
    <ActionSheetLayout {...rest} title="Location">
      <Container gap="small">
        <View style={styles.wrapper}>
          <Typography type="bodyLight">{children}</Typography>
        </View>
      </Container>
    </ActionSheetLayout>
  );
};
