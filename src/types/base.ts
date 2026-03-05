export type ErrorType = {
  error: {
    isInternalError: boolean;
    message: string;
  };
};

export enum HomeScreenTabs {
  AVAILABLE = 'AVAILABLE',
  HEADING = 'HEADING_TO',
  CAMP = 'CAMP',
  INVITES = 'INVITE',
}

export enum ViewMode {
  Mine = 'mine',
  Friends = 'friends',
}

export enum CalendarViewMode {
  Week = 'Show weekly',
  Month = 'Show monthly',
}

export enum NotificationScreenTabs {
  MESSAGES = 'MESSAGES',
  FRIENDS = 'FRIENDS',
}

export interface IconProps {
  focused: boolean;
  size: number;
}

export enum NotificationCountType {
  GENERAL = 'general',
  FRIENDS = 'friends',
  TOTAL = 'total',
}

export enum EventStatuses {
  CREATED = 'CREATED',
  CANCELED = 'CANCELED',
  DONE = 'DONE',
  HAPPENING = 'HAPPENING',
}

export type GapKeys = 'large' | 'small' | 'xLarge' | 'medium' | 'none';
