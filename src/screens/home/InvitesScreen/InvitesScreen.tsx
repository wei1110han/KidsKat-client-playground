import { EventsList } from '../components';
import { HomeScreenTabs, ViewMode } from '../constants';
import { FC } from 'react';

interface Props {
  viewMode: ViewMode;
}

export const InvitesScreen: FC<Props> = ({ viewMode }) => {
  return <EventsList viewMode={viewMode} activeTab={HomeScreenTabs.INVITES} />;
};
