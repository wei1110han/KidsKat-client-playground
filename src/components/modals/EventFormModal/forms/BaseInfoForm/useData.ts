import { familySelectors } from '@/bus/family';
import { getEventDate, showToast } from '@/helpers';
import { useNavigation } from '@react-navigation/native';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';

import PlusIcon from '@/assets/icons/plus.svg';
import { Routes } from '@/navigation/helpers/Routes';
import { StackNavigationProp } from '@react-navigation/stack';
import moment from 'moment-timezone';
import { eventSelectors } from '@/bus/event';

interface Args {
  onClose: () => void;
  visible: boolean;
}

export const useData = ({ onClose, visible }: Args) => {
  const family = useSelector(familySelectors.getMyDetail);
  const detail = useSelector(eventSelectors.getDetail);
  const children = useMemo(() => family?.kids || [], [family]);

  const navigation = useNavigation<StackNavigationProp<any>>();

  const [wasShown, setWasShown] = useState(false);

  useEffect(() => {
    if (!visible) {
      setWasShown(false);
    }
  }, [visible]);

  useEffect(() => {
    if (!children.length && visible && !wasShown) {
      showToast({
        title: `Please add at least one kid or pet to host the event. You can also add yourself as a kid to plan your own events!`,
        type: 'confirm',
        position: 'bottom',

        props: {
          icon: 'excited_face',
          onPressClose: onClose,
          button: {
            onPress: () => {
              navigation.push(Routes.FAMILY_NAVIGATOR, {
                id: 0,
                isChildFirst: true,
              });
              onClose();
            },
            text: 'Add kid',
            rightIcon: PlusIcon,
          },
        },
        autoHide: false,
      });

      setWasShown(true);
    }
  }, [children, visible, wasShown, onClose]);

  const isEventStarted = useMemo(() => {
    if (!detail) {
      return false;
    }

    return moment(detail.startDate).isBefore();
  }, [detail]);

  const checkThatHostKidIsSelected = useCallback(
    (id: number) => !!detail?.hostKids.some(kid => kid.id === id),
    [detail],
  );
  const checkThatGuestKidIsSelected = useCallback(
    (id: number) =>
      !!detail?.guestKids.some(kid => kid.status === 'COMING' && kid.id === id),
    [detail],
  );

  const eventType = detail?.type;
  const eventDate = detail?.startDate && getEventDate(detail);

  return {
    children,
    checkThatGuestKidIsSelected,
    checkThatHostKidIsSelected,
    isEventStarted,
    eventType,
    eventDate,
  };
};
