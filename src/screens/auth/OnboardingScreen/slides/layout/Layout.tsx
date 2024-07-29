import { Container, TertiaryButton, Typography } from '@/components';
import { TouchableOpacity, View, useWindowDimensions } from 'react-native';
import { Props as BaseProps } from '../interfaces';
import ChevronIcon from '@/assets/icons/chevron.svg';
import { styles } from './styles';
import { PropsWithChildren } from 'react';
import palette from '@/themes/palettes/light.palette';

export interface Props extends PropsWithChildren<BaseProps> {
  buttonTitle?: string;
}

export const Layout = ({
  onPressNext,
  buttonTitle = 'Next',
  children,
}: Props) => {
  const { width } = useWindowDimensions();

  return (
    <View style={{ width }}>
      <Container style={styles.content}>{children}</Container>

      <Container style={styles.footer}>
        <TouchableOpacity style={styles.button} onPress={onPressNext}>
          <Typography>{buttonTitle}</Typography>
          <ChevronIcon color={palette.text.default} />
        </TouchableOpacity>
      </Container>
    </View>
  );
};
