import { Container, IconButton, Typography } from '@/components';
import palette from '@/themes/palettes/light.palette';
import { View } from 'react-native';
import { styles } from './styles';
import { ToastConfigParams } from 'react-native-toast-message';
import CloseIcon from '@/assets/icons/close.svg';

import CalmFaceIcon from './assets/calm-face.svg';
import ExcitedFaceIcon from './assets/excited-face.svg';
import DogIcon from './assets/dog.svg';

const ICONS = {
  dog: <DogIcon />,
  calm_face: <CalmFaceIcon />,
  excited_face: <ExcitedFaceIcon />,
};

export const NewInfoToast = ({
  hide,
  text1,
  props,
}: ToastConfigParams<{ icon: 'dog' | 'calm_face' | 'excited_face' }>) => {
  return (
    <Container style={styles.wrapper}>
      <View style={styles.content}>
        <IconButton onPress={() => hide()} style={styles.close}>
          <CloseIcon color={palette.text.tertiary} height={15} width={15} />
        </IconButton>
        <View style={styles.icon}>{ICONS[props.icon]}</View>
        <Typography
          color="secondary"
          numberOfLines={3}
          style={styles.text}
          type="bodySmall">
          {text1}
        </Typography>
      </View>
    </Container>
  );
};
