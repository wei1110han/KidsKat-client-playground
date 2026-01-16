import { Container, Typography } from '@/components';
import { EmptyState } from '../components/EmptyState';
import { ViewMode } from '../constants';
import { getStyles } from './styles';
import { HeadingScreenProps } from './types';

export const HeadingScreen = ({ viewMode, activeTab }: HeadingScreenProps) => {
  const styles = getStyles();

  return (
    <Container gap="small" style={styles.container}>
      <Typography type="smallTitle" color="default">
        {viewMode === ViewMode.Friends
          ? 'My friends are heading to ...'
          : 'I am heading to ...'}
      </Typography>

      <EmptyState viewMode={viewMode} activeTab={activeTab} />
    </Container>
  );
};
