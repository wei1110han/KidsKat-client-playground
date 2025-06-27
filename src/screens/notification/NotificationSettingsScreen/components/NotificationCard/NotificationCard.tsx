import { Container, ContentCard } from '@/components';
import { useAnimation } from './useAnimation';

interface Props {
  isOpenReminder: boolean;
}

export const NotificationCard = ({ isOpenReminder }: Props) => {
  const { marginTop } = useAnimation({ isOpenReminder });
  return (
    <Container gap="small" style={{ marginTop: marginTop }}>
      <ContentCard
        text={['All notifications come from', 'your friends!  No ads, ever!']}
        withBorder
      />
    </Container>
  );
};
