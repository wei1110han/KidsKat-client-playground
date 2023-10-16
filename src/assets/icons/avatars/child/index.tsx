import Icon0 from './avatar.svg';
import Icon1 from './avatar-1.svg';
import Icon2 from './avatar-2.svg';
import Icon3 from './avatar-3.svg';
import Icon4 from './avatar-4.svg';
import Icon5 from './avatar-5.svg';
import Icon6 from './avatar-6.svg';
import Icon7 from './avatar-7.svg';
import { SvgProps } from 'react-native-svg';
import palette from '@/themes/palettes/light.palette';

interface Props extends SvgProps {}

export const ChildAvatars = [
  ({ color = palette.colors.yellow, ...rest }: Props) => (
    <Icon0 {...rest} color={color} />
  ),
  ({ color = palette.colors.blue, ...rest }: Props) => (
    <Icon1 {...rest} color={color} />
  ),
  ({ color = palette.colors.pink, ...rest }: Props) => (
    <Icon2 {...rest} color={color} />
  ),
  ({ color = palette.colors.darkOrange, ...rest }: Props) => (
    <Icon3 {...rest} color={color} />
  ),

  ({ color = palette.colors.darkOrange, ...rest }: Props) => (
    <Icon4 {...rest} color={color} />
  ),
  ({ color = palette.colors.pink, ...rest }: Props) => (
    <Icon5 {...rest} color={color} />
  ),
  ({ color = palette.colors.yellow, ...rest }: Props) => (
    <Icon6 {...rest} color={color} />
  ),
  ({ color = palette.colors.blue, ...rest }: Props) => (
    <Icon7 {...rest} color={color} />
  ),
];
