import { Container, Typography } from '@/components';
import { EmptyState } from '../components/EmptyState';
import { HomeScreenTabs, ViewMode } from '../constants';
import { getStyles } from './styles';
import { FC } from 'react';

interface Props {
  viewMode: ViewMode;
}

export const HeadingScreen: FC<Props> = ({ viewMode }) => {
  const styles = getStyles();

  return (
    <Container gap="small" style={styles.container}>
      <Typography type="smallTitle" color="default">
        {viewMode === ViewMode.Friends
          ? 'My friends are heading to ...'
          : 'I am heading to ...'}
      </Typography>

      <EmptyState viewMode={viewMode} activeTab={HomeScreenTabs.HEADING} />
    </Container>
  );
};
