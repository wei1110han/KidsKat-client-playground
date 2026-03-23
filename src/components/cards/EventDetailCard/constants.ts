export const LOCATION_LENGTH = 20;

export enum EventDetailCardVariants {
  Compact = 'compact',
  Extended = 'extended',
}

export const TEXT_COLOR_CONFIG = {
  [EventDetailCardVariants.Compact]: 'secondary',
  [EventDetailCardVariants.Extended]: 'default',
} as const;

export const TEXT_TYPE_CONFIG = {
  [EventDetailCardVariants.Compact]: 'hintMedium',
  [EventDetailCardVariants.Extended]: 'headlineSmall',
} as const;

export const RELATIVE_DATE_LABELS = {
  TODAY: 'Today',
  TOMORROW: 'Tomorrow',
} as const;
