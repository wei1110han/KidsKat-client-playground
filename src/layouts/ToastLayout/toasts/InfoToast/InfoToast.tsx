import { View } from 'react-native';
import { styles } from './styles';
import { Container, Typography } from '@/components/base';
import { IconButton } from '@/components/buttons';

import CloseIcon from '@/assets/icons/close.svg';
import { ToastConfigParams } from 'react-native-toast-message';
import palette from '@/themes/palettes/light.palette';

export const InfoToast = ({ hide, text1 }: ToastConfigParams<{}>) => {
  return (
    <Container style={styles.wrapper}>
      <View style={styles.content}>
        <Typography numberOfLines={2} style={styles.text} type="smallTitle">
          {text1}
        </Typography>

        <IconButton onPress={() => hide()}>
          <CloseIcon color={palette.text.tertiary} height={15} width={15} />
        </IconButton>
      </View>
    </Container>
  );
};
