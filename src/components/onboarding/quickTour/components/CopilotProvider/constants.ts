import { CopilotProps } from 'react-native-copilot';
import { customSvgPath } from '../../helpers/copilotSvgMasks';
import palette from '@/themes/palettes/light.palette';
import { CopilotTooltip } from '../CopilotTooltip';
import { styles } from './styles';

export const copilotProviderProps: CopilotProps = {
  margin: -15,
  svgMaskPath: customSvgPath,
  tooltipStyle: styles.tooltipDefaultStyles,
  tooltipComponent: CopilotTooltip,
  stepNumberComponent: () => null,
  backdropColor: palette.background.backdrop,
  arrowSize: 0,
  androidStatusBarVisible: true,
};
