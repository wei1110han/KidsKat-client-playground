import { PropsWithChildren } from 'react';
import { Modal, View } from 'react-native';
import { styles } from './styles';

interface Props {
  visible: boolean;
}

export const BackdropModal = ({
  visible,
  children,
}: PropsWithChildren<Props>) => {
  return (
    <Modal
      visible={visible}
      animationType="fade"
      transparent
      statusBarTranslucent>
      <View style={styles.wrapper}>{children}</View>
    </Modal>
  );
};
