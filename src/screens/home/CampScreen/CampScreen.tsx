import { Container, Typography } from '@/components';
import { EmptyState } from '../components';
import { ViewMode } from '../constants';
import { getStyles } from './styles';
import { CampScreenProps } from './types';

export const CampScreen = ({ viewMode, activeTab }: CampScreenProps) => {
  const styles = getStyles();

  return (
    <Container gap="small" style={styles.container}>
      <Typography type="smallTitle" color="default">
        {viewMode === ViewMode.Friends ? 'Where my friends Camp?' : 'My Camps'}
      </Typography>

      <EmptyState viewMode={viewMode} activeTab={activeTab} />
    </Container>
  );
};
