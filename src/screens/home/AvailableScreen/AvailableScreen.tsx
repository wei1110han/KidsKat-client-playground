import { FC } from 'react';
import { EventsList } from '../components';
import { HomeScreenTabs, ViewMode } from '../constants';

interface Props {
  viewMode: ViewMode;
}

export const AvailableScreen: FC<Props> = ({ viewMode }) => {
  return (
    <EventsList viewMode={viewMode} activeTab={HomeScreenTabs.AVAILABLE} />
  );
};
