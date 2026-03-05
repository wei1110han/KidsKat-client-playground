import {
  Calendar,
  EventDetailModal,
  Typography,
  PickFriendsModal,
  EventDetailCard,
  ListEmptyState,
} from '@/components';
import { View, FlatList, TouchableOpacity, ListRenderItem } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useCallback } from 'react';
import ChevronIcon from '@/assets/icons/chevron.svg';

import { FullDayScheduleModal, WeekCalendarWidget } from './components';
import FilterIcon from '@/assets/icons/filter.svg';

import { useData } from './useData';
import { getStyles } from './styles';
import { Event } from '@/bus/event';
import { useModalState } from '@/hooks';
import { CalendarViewMode } from '@/types';
import { CALENDAR_LABEL } from './constants';
import { HIT_SLOP } from '@/constants';

type ModalTypes = 'friends-filter';

interface FullSchedule {
  events: Event.Item[];
  date: string;
}

export const CalendarScreen = () => {
  const styles = getStyles();

  const [modalType, setModalType] = useModalState<ModalTypes | ''>({
    defaultValue: '',
    close: () => '',
  });
  const [fullSchedule, setFullSchedule] = useModalState<FullSchedule | null>({
    defaultValue: null,
    close: () => null,
  });
  const [detailId, setDetailId] = useModalState<number>({
    defaultValue: 0,
    close: () => 0,
  });

  const {
    events,
    month,
    setCurrentDate,
    active,
    setActive,
    eventsByDate,
    userId,
    selectedFriends,
    setSelectedFriends,
    switchMode,
    setSwitchMode,
    openedEventId,
    setOpenedEventId,
    monthTitle,
    handlePrevMonth,
    handleNextMonth,
  } = useData();

  const renderItem: ListRenderItem<Event.Item> = useCallback(
    ({ item }) => {
      const isMine = item.createdByUser?.id === userId;

      return (
        <EventDetailCard
          event={item}
          isMine={isMine}
          style={styles.card}
          onPress={() => setOpenedEventId(item.id)}
        />
      );
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [userId, setOpenedEventId],
  );

  return (
    <SafeAreaView style={styles.wrapper} edges={['top']}>
      {switchMode === CalendarViewMode.Week && (
        <>
          <WeekCalendarWidget
            active={active}
            setActive={setActive}
            events={eventsByDate}
          />

          <FlatList
            data={eventsByDate[active] || []}
            renderItem={renderItem}
            keyExtractor={(item) => item.id.toString()}
            contentContainerStyle={styles.contentContainerStyles}
            ListEmptyComponent={<ListEmptyState label="Nothing planned yet" />}
          />
        </>
      )}

      {switchMode === CalendarViewMode.Month && (
        <View style={styles.content}>
          <View style={styles.monthHeader}>
            <TouchableOpacity onPress={handlePrevMonth} hitSlop={HIT_SLOP}>
              <ChevronIcon
                color={styles.arrow.color}
                style={styles.chevronLeft}
                width={24}
                height={24}
              />
            </TouchableOpacity>

            <Typography type="headlineBold">{monthTitle}</Typography>

            <TouchableOpacity onPress={handleNextMonth} hitSlop={HIT_SLOP}>
              <ChevronIcon color={styles.arrow.color} width={24} height={24} />
            </TouchableOpacity>
          </View>

          <Calendar
            onOpenFullSchedule={setFullSchedule}
            subtrahend={222}
            month={month}
            events={events}
            onPressOnEvent={setDetailId}
            setCurrentDate={setCurrentDate}
            withoutTitle
          />
        </View>
      )}

      <View style={styles.switchLabel}>
        <TouchableOpacity
          hitSlop={HIT_SLOP}
          onPress={() => setSwitchMode(CALENDAR_LABEL[switchMode].label)}>
          <Typography type="footnote" color={CALENDAR_LABEL[switchMode].color}>
            {CALENDAR_LABEL[switchMode].label}
          </Typography>
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => setModalType('friends-filter')}
          hitSlop={HIT_SLOP}>
          <FilterIcon width={18} height={18} />
        </TouchableOpacity>
      </View>

      <FullDayScheduleModal
        visible={!!fullSchedule}
        events={fullSchedule?.events || []}
        date={fullSchedule?.date || ''}
        onClose={() => setFullSchedule(null)}
      />
      <EventDetailModal
        id={detailId}
        onClose={() => setDetailId(0)}
        visible={!!detailId}
      />
      <PickFriendsModal
        title="Filter by Friend"
        saveButtonLabel="Apply"
        singleSelect
        withTags
        withGroups
        value={selectedFriends}
        visible={modalType === 'friends-filter'}
        onClose={() => setModalType('')}
        onChange={(item) => setSelectedFriends(item)}
      />
      <EventDetailModal
        id={openedEventId || 0}
        visible={!!openedEventId}
        onClose={() => setOpenedEventId(null)}
      />
    </SafeAreaView>
  );
};
