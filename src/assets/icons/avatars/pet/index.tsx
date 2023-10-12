import Icon0 from './avatar.svg';
import Icon1 from './avatar-1.svg';
import { SvgProps } from 'react-native-svg';
import palette from '@/themes/palettes/light.palette';

interface Props extends SvgProps {}

export const PetAvatars = [
  ({ color = palette.colors.yellow, ...rest }: Props) => (
    <Icon0 {...rest} color={color} />
  ),
  ({ color = palette.colors.darkOrange, ...rest }: Props) => (
    <Icon1 {...rest} color={color} />
  ),
];
