import { MOCK_USER_CAMP, MOCK_FRIEND_CAMP } from '../CampScreen/mockData';

export enum HomeScreenTabs {
  AVAILABLE = 'OPEN_HOUSE',
  HEADING = 'HEADING_TO',
  CAMP = 'CAMP',
  INVITES = 'INVITE',
}

export enum ViewMode {
  Mine = 'mine',
  Friends = 'friends',
}

export const VIEW_MODE_CONFIG = {
  [ViewMode.Mine]: {
    data: MOCK_USER_CAMP,
    title: 'My Camps',
    showBadge: true,
  },
  [ViewMode.Friends]: {
    data: MOCK_FRIEND_CAMP,
    title: 'Where my friends Camp?',
    showBadge: false,
  },
} as const;

export const CARD_BADGE_LABEL: Record<ViewMode, string> = {
  [ViewMode.Mine]: 'Mine',
  [ViewMode.Friends]: '',
};
