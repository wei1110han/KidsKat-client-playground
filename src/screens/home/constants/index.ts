import { MOCK_USER, MOCK_FRIEND } from '../mockData';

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

const VIEW_MODE_TITLES: Record<ViewMode, Record<HomeScreenTabs, string>> = {
  [ViewMode.Mine]: {
    [HomeScreenTabs.CAMP]: 'My Camps',
    [HomeScreenTabs.AVAILABLE]: 'My available slots',
    [HomeScreenTabs.HEADING]: 'I am heading to ...',
    [HomeScreenTabs.INVITES]: 'My Invites',
  },
  [ViewMode.Friends]: {
    [HomeScreenTabs.CAMP]: 'Where my friends Camp',
    [HomeScreenTabs.AVAILABLE]: `Who's available to play?`,
    [HomeScreenTabs.HEADING]: 'My friends are heading to ...',
    [HomeScreenTabs.INVITES]: 'Invites from my friends',
  },
};

export const VIEW_MODE_CONFIG = {
  [ViewMode.Mine]: {
    data: MOCK_USER,
    title: (type: HomeScreenTabs) =>
      VIEW_MODE_TITLES[ViewMode.Mine][type] ?? '',
    showBadge: true,
  },
  [ViewMode.Friends]: {
    data: MOCK_FRIEND,
    title: (type: HomeScreenTabs) =>
      VIEW_MODE_TITLES[ViewMode.Friends][type] ?? '',
    showBadge: false,
  },
} as const;

export const CARD_BADGE_LABEL: Record<ViewMode, string> = {
  [ViewMode.Mine]: 'Mine',
  [ViewMode.Friends]: '',
};

export const CARD_TITLE: Record<HomeScreenTabs, string> = {
  [HomeScreenTabs.HEADING]: ` is heading to`,
  [HomeScreenTabs.CAMP]: ` goes to camp`,
  [HomeScreenTabs.AVAILABLE]: ` is available`,
  [HomeScreenTabs.INVITES]: ` invited you to`,
};

export const UNKNOWN = 'Unknown';

export const COMMON_EVENT_PARAMS = {
  offset: 0,
  limit: 1000000,
  excludeOwnEvents: false,
};
