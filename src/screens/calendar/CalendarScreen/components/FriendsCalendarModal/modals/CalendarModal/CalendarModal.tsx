import { Child } from '@/bus/child';
import {
  ActionSheetLayout,
  Calendar,
  Container,
  EventDetailModal,
  Typography,
} from '@/components';

import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';
import EditIcon from '@/assets/icons/edit.svg';
import { useScroll } from '@/hooks';
import { useData } from './useData';
import { useState } from 'react';

interface Props {
  child: Child.Item | null;
  onClose: () => void;
  visible: boolean;
}

export const CalendarModal = ({ child, onClose, visible }: Props) => {
  const scroll = useScroll(visible);

  const [detailId, setDetailId] = useState(0);

  const { events } = useData({ id: child?.id, dates: scroll.dates });

  return (
    <ActionSheetLayout
      onClose={onClose}
      visible={visible}
      title={`Events with ${child?.name}`}>
      {visible && (
        <Calendar
          onOpenFullSchedule={() => {}}
          style={styles.wrapper}
          subtrahend={276}
          scroll={scroll}
          events={events}
          onPressOnEvent={setDetailId}
        />
      )}

      <Container style={styles.footer}>
        <EditIcon color={palette.text.default} />
        <Typography type="footnote">Event hosted by you</Typography>
      </Container>

      <EventDetailModal
        id={detailId}
        visible={!!detailId}
        onClose={() => setDetailId(0)}
      />
    </ActionSheetLayout>
  );
};
