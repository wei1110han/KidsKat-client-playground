import { HomeScreenTabs, ViewMode } from '../constants';
import { FC } from 'react';
import { EventsList } from '../components';

interface Props {
  viewMode: ViewMode;
}

export const HeadingScreen: FC<Props> = ({ viewMode }) => {
  return <EventsList viewMode={viewMode} activeTab={HomeScreenTabs.HEADING} />;
};
