import { CopilotProps } from 'react-native-copilot';
import { COPILOT_STEPS } from '../types';

const MASK_SIZES = {
  width: 56,
  height: 61,
} as const;

const MASK_RADIUS = 20;

const CIRCLE_MASK_RADIUS = 40;

export const circleSvgPath: CopilotProps['svgMaskPath'] = ({
  position,
  canvasSize,
  size,
}) => {
  const initialX = (position.x as any)._value as number;
  const initialY = (position.y as any)._value as number;

  const sizeX = (size.x as any)._value as number;
  const sizeY = (size.y as any)._value as number;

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
    m-${CIRCLE_MASK_RADIUS},0
    a${CIRCLE_MASK_RADIUS},${CIRCLE_MASK_RADIUS} 0 1,0 ${
    CIRCLE_MASK_RADIUS * 2
  },0
    a${CIRCLE_MASK_RADIUS},${CIRCLE_MASK_RADIUS} 0 1,0 -${
    CIRCLE_MASK_RADIUS * 2
  },0
  `;
};

export const roundedRectSvgPath: CopilotProps['svgMaskPath'] = ({
  position,
  size,
  canvasSize,
}) => {
  const initialX = (position.x as any)._value as number;
  const initialY = (position.y as any)._value as number;

  const sizeX = (size.x as any)._value as number;
  const sizeY = (size.y as any)._value as number;

  const centerX = initialX + sizeX / 2;
  const centerY = initialY + sizeY / 2;

  const x = centerX - MASK_SIZES.width / 2;
  const y = centerY - MASK_SIZES.height / 2;

  return `
    M0,0H${canvasSize.x}V${canvasSize.y}H0V0Z
    M${x + MASK_RADIUS},${y}
    H${x + MASK_SIZES.width - MASK_RADIUS}
    A${MASK_RADIUS},${MASK_RADIUS} 0 0 1 ${x + MASK_SIZES.width},${
    y + MASK_RADIUS
  }
    V${y + MASK_SIZES.height - MASK_RADIUS}
    A${MASK_RADIUS},${MASK_RADIUS} 0 0 1 ${
    x + MASK_SIZES.width - MASK_RADIUS
  },${y + MASK_SIZES.height}
    H${x + MASK_RADIUS}
    A${MASK_RADIUS},${MASK_RADIUS} 0 0 1 ${x},${
    y + MASK_SIZES.height - MASK_RADIUS
  }
    V${y + MASK_RADIUS}
    A${MASK_RADIUS},${MASK_RADIUS} 0 0 1 ${x + MASK_RADIUS},${y}
    Z
  `;
};

export const customSvgPath: CopilotProps['svgMaskPath'] = ({
  position,
  canvasSize,
  size,
  step,
}) => {
  if (step.name === COPILOT_STEPS.INVITES) {
    return circleSvgPath({ position, canvasSize, step, size });
  } else {
    return roundedRectSvgPath({ position, canvasSize, step, size });
  }
};
