import { Container, IconButton, PrimaryButton, Typography } from '@/components';
import palette from '@/themes/palettes/light.palette';
import { View } from 'react-native';
import { styles } from './styles';
import { ToastConfigParams } from 'react-native-toast-message';
import CloseIcon from '@/assets/icons/close.svg';

import CalmFaceIcon from '@/assets/icons/toast/calm-face.svg';
import ExcitedFaceIcon from '@/assets/icons/toast/excited-face.svg';
import FunnyFaceIcon from '@/assets/icons/toast/funny-face.svg';
import DogIcon from '@/assets/icons/toast/dog.svg';

import { FC } from 'react';
import { SvgProps } from 'react-native-svg';

const ICONS = {
  dog: <DogIcon />,
  calm_face: <CalmFaceIcon />,
  excited_face: <ExcitedFaceIcon />,
  funny_face: <FunnyFaceIcon />,
};

interface Props {
  hasAdditionalMargin?: boolean;
  icon: 'dog' | 'calm_face' | 'excited_face' | 'funny_face';
  button?: {
    onPress: () => void;
    text: string;
    rightIcon?: FC<SvgProps>;
  };
}

export const InfoToast = ({ hide, text1, props }: ToastConfigParams<Props>) => {
  console.log(props.icon);

  return (
    <Container
      style={[
        styles.wrapper,
        props.hasAdditionalMargin && { marginBottom: 64 },
      ]}>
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

        {props.button && (
          <Container>
            <PrimaryButton
              wrapperStyle={styles.button}
              rightIcon={props.button.rightIcon}
              onPress={() => {
                props.button?.onPress?.();
                hide();
              }}>
              {props.button.text}
            </PrimaryButton>
          </Container>
        )}
      </View>
    </Container>
  );
};
