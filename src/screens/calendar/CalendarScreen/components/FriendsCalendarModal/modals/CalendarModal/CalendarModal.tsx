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
import { Platform, View, useWindowDimensions } from 'react-native';
import { FullDayScheduleModal } from '../../../FullDayScheduleModal';
import { Event } from '@/bus/event';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

interface Props {
  child: Child.Item | null;
  onClose: () => void;
  visible: boolean;
}

interface FullSchedule {
  events: Event.Item[];
  date: string;
}

export const CalendarModal = ({ child, onClose, visible }: Props) => {
  const [detailId, setDetailId] = useState(0);
  const [fullSchedule, setFullSchedule] = useState<FullSchedule | null>(null);

  const { events, setCurrentDate, month } = useData({ id: child?.id });

  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  return (
    <ActionSheetLayout
      onClose={onClose}
      visible={visible}
      title={`Events with ${child?.name}`}>
      <GestureHandlerRootView style={{ height: height - 64 }}>
        {visible && (
          <Calendar
            onOpenFullSchedule={setFullSchedule}
            wrapperStyles={styles.wrapper}
            subtrahend={Platform.OS === 'ios' ? 180 : 256}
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
      </GestureHandlerRootView>

      <EventDetailModal
        id={detailId}
        visible={!!detailId}
        onClose={() => setDetailId(0)}
      />
      <FullDayScheduleModal
        visible={!!fullSchedule}
        events={fullSchedule?.events || []}
        date={fullSchedule?.date || ''}
        onClose={() => setFullSchedule(null)}
      />
    </ActionSheetLayout>
  );
};
