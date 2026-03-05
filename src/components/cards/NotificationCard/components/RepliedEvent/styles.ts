import palette from '@/themes/palettes/light.palette';
import { commonStyles } from '../commonStyles';

export const getStyles = (isActive: boolean) => ({
  ...commonStyles,
  icon: {
    color: isActive ? palette.text.blue : palette.text.darkDisabled,
  },
});
