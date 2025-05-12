import { Container, Typography, ShareGroupCard } from '@/components';
import { ActionSheetLayout } from '@/components/layouts';
import { View } from 'react-native';
import ExcitedFace from '@/assets/icons/toast/excited-face.svg';

import { Group } from '@/bus/group';
import { styles } from './styles';

interface Args {
  visible: boolean;
  onClose: () => void;
  createdGroup: Group.Item;
}

export const SuccessModal = ({ onClose, visible, createdGroup }: Args) => {
  return (
    <ActionSheetLayout title="" onClose={onClose} visible={visible}>
      <View style={styles.icon}>
        <ExcitedFace />
      </View>
      <Typography
        color="secondary"
        numberOfLines={3}
        style={styles.text}
        type="bodySmall">
        Group created!
      </Typography>

      <Container gap="small" style={styles.descriptionContainer}>
        <ShareGroupCard groupToShare={createdGroup} />
      </Container>
    </ActionSheetLayout>
  );
};
