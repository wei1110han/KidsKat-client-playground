import { CopilotProps } from 'react-native-copilot';
import { Animated } from 'react-native';
import { CopilotSteps } from '../types';

const MASK_RADIUS = 30;

interface AnimatedWithValue extends Animated.Value {
  _value: number;
}

interface AnimatedValueXYWithValue extends Animated.ValueXY {
  x: AnimatedWithValue;
  y: AnimatedWithValue;
}

type SvgMaskPathFunction = CopilotProps['svgMaskPath'];

export const circleSvgPath: SvgMaskPathFunction = ({
  position,
  canvasSize,
  size,
}) => {
  const pos = position as AnimatedValueXYWithValue;
  const sz = size as AnimatedValueXYWithValue;

  const initialX = pos.x._value;
  const initialY = pos.y._value;

  const sizeX = sz.x._value;
  const sizeY = sz.y._value;

  const centerX = initialX + sizeX / 2;
  const centerY = initialY + sizeY / 2;

  return `
    M0,0
    H${canvasSize.x}
    V${canvasSize.y}
    H0
    V0
    Z
    M${centerX},${centerY}
    m-${MASK_RADIUS},0
    a${MASK_RADIUS},${MASK_RADIUS} 0 1,0 ${MASK_RADIUS * 2},0
    a${MASK_RADIUS},${MASK_RADIUS} 0 1,0 -${MASK_RADIUS * 2},0
  `;
};

export const roundedRectSvgPath: CopilotProps['svgMaskPath'] = ({
  position,
  size,
  canvasSize,
}) => {
  const pos = position as AnimatedValueXYWithValue;
  const sz = size as AnimatedValueXYWithValue;

  const initialX = pos.x._value;
  const initialY = pos.y._value;

  const sizeX = sz.x._value;
  const sizeY = sz.y._value;

  return `
    M0,0H${canvasSize.x}V${canvasSize.y}H0V0Z
    M${initialX + MASK_RADIUS},${initialY}
    H${initialX + sizeX - MASK_RADIUS}
    A${MASK_RADIUS},${MASK_RADIUS} 0 0 1 ${initialX + sizeX},${
    initialY + MASK_RADIUS
  }
    V${initialY + sizeY - MASK_RADIUS}
    A${MASK_RADIUS},${MASK_RADIUS} 0 0 1 ${initialX + sizeX - MASK_RADIUS},${
    initialY + sizeY
  }
    H${initialX + MASK_RADIUS}
    A${MASK_RADIUS},${MASK_RADIUS} 0 0 1 ${initialX},${
    initialY + sizeY - MASK_RADIUS
  }
    V${initialY + MASK_RADIUS}
    A${MASK_RADIUS},${MASK_RADIUS} 0 0 1 ${initialX + MASK_RADIUS},${initialY}
    Z
  `;
};

export const customSvgPath: SvgMaskPathFunction = (args) => {
  switch (args.step.name) {
    case CopilotSteps.TABS:
      return roundedRectSvgPath(args);
    default:
      return circleSvgPath(args);
  }
};
