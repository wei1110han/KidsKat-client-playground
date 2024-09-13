import { Child } from '@/bus/child';
import { EVENT_COLORS, Event } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { ShortChildCard } from '@/components/cards';
import { useMemo, useState } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { styles } from './styles';
import { UnknownChildrenModal } from './components';

import moment from 'moment-timezone';
import { Typography } from '@/components/base';
import { useModalState } from '@/hooks';

interface Props {
  detail: Event.Detail;
  kids: Child.Item[];

  onSelectChild: (child: Child.Item) => void;
  selectedChildren: Child.Item[];
}

export const IncomingChildrenView = ({
  detail,
  onSelectChild,
  selectedChildren,
  kids,
}: Props) => {
  const family = useSelector(familySelectors.getMyDetail);
  const [isOpenedUnknownModal, setIsOpenedUnknownModal] =
    useModalState<boolean>({ defaultValue: false, close: () => false });

  const myChildren = useMemo(
    () => kids.filter(item => item.familyId === family?.id) || [],
    [kids, family],
  );

  const restChildren = useMemo(
    () => kids.filter(item => item.familyId !== family?.id) || [],
    [kids, family],
  );

  const isInPast = useMemo(
    () => moment(new Date(detail.endDate)).isBefore(),
    [detail],
  );

  const hasUnknown = useMemo(
    () =>
      !!detail.eventEmailInvitations.filter(
        ({ status }) => status === 'ACCEPTED',
      ).length ||
      detail.guestKids.some(
        ({ id, status }) =>
          !myChildren.find(child => child.id === id) && status === 'COMING',
      ),
    [],
  );

  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      horizontal
      contentContainerStyle={styles.container}
      style={styles.wrapper}>
      {myChildren.map(child => (
        <ShortChildCard
          key={child.id}
          child={child}
          isActive={selectedChildren.some(({ id }) => id === child.id)}
          onPress={isInPast ? undefined : () => onSelectChild(child)}
        />
      ))}
      {hasUnknown && <View style={styles.divider} />}

      {hasUnknown && (
        <TouchableOpacity
          onPress={() => setIsOpenedUnknownModal(true)}
          activeOpacity={0.6}
          style={styles.others}>
          <View
            style={[
              styles.circle,
              { backgroundColor: EVENT_COLORS[detail.type] },
            ]}>
            <Typography type="headlineMedium" color="white">
              ?
            </Typography>
          </View>
          <Typography type="smallCaption">Others</Typography>
        </TouchableOpacity>
      )}

      <UnknownChildrenModal
        visible={isOpenedUnknownModal}
        onClose={() => setIsOpenedUnknownModal(false)}
        children={restChildren}
        emails={detail.eventEmailInvitations}
        type={detail.type}
      />

      {/* 
      {known.map(child => (
        <ShortChildCard key={child.id} child={child} isActive />
      ))}
      {!!unknown.length && (
        <CountCard
          color={palette.background.dark}
          number={unknown.length}
          title="Unknown"
        />
      )} */}
    </ScrollView>
  );
};
