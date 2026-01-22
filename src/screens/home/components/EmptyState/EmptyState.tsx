import { Container, EventTypeButton, Typography } from '@/components';
import { FC } from 'react';
import { HomeScreenTabs, ViewMode } from '../../constants';
import EmptyAnnouncementIcon from './assets/empty-announcement.svg';
import { getStyles } from './styles';
import { DESCRIPTIONS } from './constants';

interface EmptyStateProps {
  viewMode: ViewMode;
  activeTab: HomeScreenTabs;
}

export const EmptyState: FC<EmptyStateProps> = ({ viewMode, activeTab }) => {
  const styles = getStyles();

  return (
    <>
      {viewMode === ViewMode.Friends ? (
        <Container gap="small" style={[styles.friendsState, styles.container]}>
          <EmptyAnnouncementIcon />
          <Typography type="footnote" color="tertiary">
            Waiting for new announces..
          </Typography>
        </Container>
      ) : (
        <Container style={[styles.mineState, styles.container]}>
          <Typography type="footnote" color="tertiary">
            {DESCRIPTIONS[activeTab]}
          </Typography>

          <EventTypeButton type={activeTab} style={styles.mineContainer} />
        </Container>
      )}
    </>
  );
};
