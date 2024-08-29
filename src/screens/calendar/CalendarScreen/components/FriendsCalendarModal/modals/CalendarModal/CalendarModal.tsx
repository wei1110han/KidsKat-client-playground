import { Child } from '@/bus/child';
import { ActionSheetLayout, Calendar, EventDetailModal } from '@/components';

import { getStyles } from './styles';

import { useData } from './useData';
import { useState } from 'react';
import { Platform, View, useWindowDimensions } from 'react-native';
import { FullDayScheduleModal } from '../../../FullDayScheduleModal';
import { Event } from '@/bus/event';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useModalState } from '@/hooks';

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
  const [detailId, setDetailId] = useModalState({
    defaultValue: 0,
    close: () => 0,
  });
  const [fullSchedule, setFullSchedule] = useModalState<FullSchedule | null>({
    defaultValue: null,
    close: () => null,
  });

  const { events, setCurrentDate, month } = useData({ id: child?.id });

  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  return (
    <ActionSheetLayout
      isLastInStack={!fullSchedule && !detailId}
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
