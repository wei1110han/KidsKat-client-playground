import { EVENT_COLORS } from '@/bus/event';
import palette from '@/themes/palettes/light.palette';

interface Args {
  isMine: boolean;
  isPreviouslyAccepted: boolean;
}

export const getCardAccentColor = ({
  isMine,
  isPreviouslyAccepted,
}: Args): string => {
  if (isMine) {
    return palette.text.secondary;
  }

  if (isPreviouslyAccepted) {
    return EVENT_COLORS.INVITE;
  }

  return palette.border.light;
};
