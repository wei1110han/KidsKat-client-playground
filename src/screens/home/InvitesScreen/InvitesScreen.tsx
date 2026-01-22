import { Container, Typography } from '@/components';
import { EmptyState } from '../components';
import { HomeScreenTabs, ViewMode } from '../constants';
import { getStyles } from './styles';
import { FC } from 'react';

interface Props {
  viewMode: ViewMode;
}

export const InvitesScreen: FC<Props> = ({ viewMode }) => {
  const styles = getStyles();

  return (
    <Container gap="small" style={styles.container}>
      <Typography type="smallTitle" color="default">
        {viewMode === ViewMode.Friends
          ? 'Invites from my friends'
          : 'My Invites'}
      </Typography>

      <EmptyState viewMode={viewMode} activeTab={HomeScreenTabs.INVITES} />
    </Container>
  );
};
