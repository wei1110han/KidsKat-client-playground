import { MOCK_USER, MOCK_FRIEND } from '../mockData';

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
    data: MOCK_USER,
    title: 'My Camps',
    showBadge: true,
  },
  [ViewMode.Friends]: {
    data: MOCK_FRIEND,
    title: 'Where my friends Camp?',
    showBadge: false,
  },
} as const;

export const CARD_BADGE_LABEL: Record<ViewMode, string> = {
  [ViewMode.Mine]: 'Mine',
  [ViewMode.Friends]: '',
};

type TitledTabs = HomeScreenTabs.HEADING | HomeScreenTabs.CAMP;
export const CARD_TITLE: Record<TitledTabs, string> = {
  [HomeScreenTabs.HEADING]: ` is heading to`,
  [HomeScreenTabs.CAMP]: ` goes to camp`,
};
