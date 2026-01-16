import { Container, Typography } from '@/components';
import { EmptyState } from '../components';
import { ViewMode } from '../constants';
import { getStyles } from './styles';
import { InvitesScreenProps } from './types';

export const InvitesScreen = ({ viewMode, activeTab }: InvitesScreenProps) => {
  const styles = getStyles();

  return (
    <Container gap="small" style={styles.container}>
      <Typography type="smallTitle" color="default">
        {viewMode === ViewMode.Friends
          ? 'Invites from my friends'
          : 'My Invites'}
      </Typography>

      <EmptyState viewMode={viewMode} activeTab={activeTab} />
    </Container>
  );
};
