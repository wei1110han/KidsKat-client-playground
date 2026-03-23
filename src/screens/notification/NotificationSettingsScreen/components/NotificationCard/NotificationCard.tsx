import { Container, ContentCard } from '@/components';

export const NotificationCard = () => {
  return (
    <Container gap="small">
      <ContentCard
        text={['All notifications come from', 'your friends!  No ads, ever!']}
        withBorder
      />
    </Container>
  );
};
