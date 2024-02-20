import { View } from 'react-native';
import { styles } from './styles';
import { Container, Typography } from '@/components/base';

import CloseIcon from '@/assets/icons/close.svg';
import { ToastConfigParams } from 'react-native-toast-message';
import palette from '@/themes/palettes/light.palette';
import { IconButton } from '@/components';

export const ErrorToast = ({ hide, text1 }: ToastConfigParams<{}>) => {
  return (
    <Container style={styles.wrapper}>
      <View style={styles.content}>
        <Typography
          style={styles.text}
          type="bodySmall"
          color="error"
          numberOfLines={3}>
          {text1}
        </Typography>

        <IconButton onPress={() => hide()}>
          <CloseIcon color={palette.text.tertiary} height={15} width={15} />
        </IconButton>
      </View>
    </Container>
  );
};
