import { View, ViewProps } from 'react-native';
import { styles } from './styles';
import { Typography } from '@/components';
import palette from '@/themes/palettes/light.palette';

interface Props extends ViewProps {
  backgroundColor: string;
  textColor: keyof typeof palette.text;
}
export const TagLabel = ({
  backgroundColor,
  textColor,
  children,
  ...rest
}: Props) => {
  return (
    <View {...rest} style={[styles.wrapper, { backgroundColor }]}>
      <Typography color={textColor} type="tagLabel">
        {children}
      </Typography>
    </View>
  );
};
