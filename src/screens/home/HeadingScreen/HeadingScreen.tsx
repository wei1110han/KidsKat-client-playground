import { FC } from 'react';
import { EventsList } from '../components';
import { HomeScreenTabs, ViewMode } from '@/types';

interface Props {
  viewMode: ViewMode;
}

export const HeadingScreen: FC<Props> = ({ viewMode }) => {
  return <EventsList viewMode={viewMode} activeTab={HomeScreenTabs.HEADING} />;
};
