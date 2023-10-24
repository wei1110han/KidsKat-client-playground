import { Child } from '@/bus/child';
import {
  ActionSheetLayout,
  Calendar,
  Container,
  EventDetailModal,
  Typography,
} from '@/components';

import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';
import EditIcon from '@/assets/icons/edit.svg';

import { useData } from './useData';
import { useState } from 'react';
import { useWindowDimensions } from 'react-native';

interface Props {
  child: Child.Item | null;
  onClose: () => void;
  visible: boolean;
}

export const CalendarModal = ({ child, onClose, visible }: Props) => {
  const [detailId, setDetailId] = useState(0);

  const { events, setCurrentDate, month } = useData({ id: child?.id });

  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  return (
    <ActionSheetLayout
      onClose={onClose}
      visible={visible}
      title={`Events with ${child?.name}`}>
      {visible && (
        <Calendar
          onOpenFullSchedule={() => {}}
          wrapperStyles={styles.wrapper}
          subtrahend={276}
          month={month}
          events={events}
          onPressOnEvent={setDetailId}
          setCurrentDate={setCurrentDate}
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
