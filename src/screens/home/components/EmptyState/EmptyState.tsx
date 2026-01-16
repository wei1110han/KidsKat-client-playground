import { Container, Typography } from '@/components';
import { FC } from 'react';
import { HomeScreenTabs, ViewMode } from '../../constants';
import EmptyAnnouncementIcon from './assets/empty-announcement.svg';
import { getStyles } from './styles';
import { useData } from './useData';

interface EmptyStateProps {
  viewMode: ViewMode;
  activeTab: HomeScreenTabs;
}

export const EmptyState: FC<EmptyStateProps> = ({ viewMode, activeTab }) => {
  const { TabIcon, tabLabel, currentTabColor } = useData({ activeTab });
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
            Nothing shared yet
          </Typography>

          <Container style={styles.mineContainer}>
            <TabIcon width={24} height={24} color={currentTabColor.icon} />
            <Typography
              type="bodyBold"
              color={currentTabColor.text}
              style={styles.tabLabel}>
              {tabLabel}
            </Typography>
          </Container>
        </Container>
      )}
    </>
  );
};
