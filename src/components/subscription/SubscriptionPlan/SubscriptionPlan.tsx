import { View } from 'react-native';
import { styles } from './styles';
import { Container, Typography } from '../../base';
import { ReactNode } from 'react';
import { BasicFooter, FullFooter } from './footers';
import palette from '@/themes/palettes/light.palette';

interface Props {
  price: string;
  type: 'BASE' | 'FULL';

  isActive: boolean;
  isTrial: boolean;

  isDefaultScreen: boolean;
  endDate?: string;

  onPress: () => void;
}

const TITLES: Record<Props['type'], string> = {
  BASE: 'Basic',
  FULL: 'Unlimited',
};
const DESCRIPTIONS: Record<Props['type'], string> = {
  BASE: `You can create 1 event per month
No limit to reply to friends’ events`,
  FULL: 'Unlimited access to all features',
};

const COLORS: Record<Props['type'], keyof typeof palette.text> = {
  BASE: 'blue',
  FULL: 'pink',
};

export const SubscriptionPlan = ({
  isActive,
  isDefaultScreen,
  isTrial,
  price,
  type,
  endDate = '',
  onPress,
}: Props) => {
  const FOOTERS: Record<Props['type'], ReactNode> = {
    BASE: (
      <BasicFooter
        isActive={isActive}
        isDefaultScreen={isDefaultScreen}
        isTrial={isTrial}
        onPress={onPress}
      />
    ),
    FULL: (
      <FullFooter
        isActive={isActive}
        isDefaultScreen={isDefaultScreen}
        isTrial={isTrial}
        endDate={endDate}
        onPress={onPress}
      />
    ),
  };

  const footer = FOOTERS[type];

  return (
    <Container isMargin gap="small" style={styles.wrapper}>
      <View style={styles.header}>
        <Typography color={COLORS[type]} type="largeText">
          {TITLES[type]}
        </Typography>
        <Typography type="smallerLightCaption">{price}</Typography>
      </View>

      <Typography style={styles.description} type="bodySemiBold">
        {DESCRIPTIONS[type]}
      </Typography>

      <View style={styles.footer}>{footer}</View>
    </Container>
  );
};
