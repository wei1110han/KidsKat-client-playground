import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  Control,
  useFieldArray,
  UseFormTrigger,
  type UseFormGetValues,
} from 'react-hook-form';
import { useSelector } from 'react-redux';
import moment from 'moment-timezone';

import { familySelectors } from '@/bus/family';
import { getEventDate, showToast } from '@/helpers';
import { useNavigation } from '@react-navigation/native';
import { Routes } from '@/navigation/helpers/Routes';
import { StackNavigationProp } from '@react-navigation/stack';
import { Event, eventSelectors } from '@/bus/event';
import PlusIcon from '@/assets/icons/plus.svg';

interface Args {
  onClose: () => void;
  control: Control<Event.Form>;
  getValues: UseFormGetValues<Event.Form>;
  trigger?: UseFormTrigger<Event.Form>;
  visible: boolean;
}

const MAX_AMOUNT_PARSE_EMAILS = 50;

export const useData = ({
  onClose,
  visible,
  control,
  getValues,
  trigger,
}: Args) => {
  const family = useSelector(familySelectors.getMyDetail);
  const detail = useSelector(eventSelectors.getDetail);
  const children = useMemo(() => family?.kids || [], [family]);

  const navigation = useNavigation<StackNavigationProp<any>>();

  const [wasShown, setWasShown] = useState(false);
  const [stringEmails, setStringEmails] = useState<string>('');

  const { prepend, fields, remove } = useFieldArray({
    control,
    name: 'emails',
  });

  useEffect(() => {
    if (!visible) {
      setWasShown(false);
    }
  }, [visible]);

  const showTooMuchEmailsError = () =>
    showToast({
      title:
        "Oops! You've exceeded the number of concurrent email requests, so only 50 emails were processed.",
      position: 'bottom',
      type: 'error',
    });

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
    (id: number) => !!detail?.hostKids.some((kid) => kid.id === id),
    [detail],
  );

  const checkThatGuestKidIsSelected = useCallback(
    (id: number) =>
      !!detail?.guestKids.some(
        (kid) => kid.status === 'COMING' && kid.id === id,
      ),
    [detail],
  );

  const splitEmailsString = (emailsStr: string) => {
    if (!emailsStr) return [];
    return emailsStr.split(/[,; ]\s*/).filter((e) => e.trim().length > 0);
  };

  const populateEmails = useCallback(
    (emails: string) => {
      remove();
      splitEmailsString(emails).forEach((email, i) => {
        if (i > MAX_AMOUNT_PARSE_EMAILS - 1) {
          setTimeout(showTooMuchEmailsError, 500);
          return;
        }
        prepend({ value: email });
      });
      setTimeout(() => trigger?.('emails'), 0);
    },
    [remove, prepend, trigger],
  );

  useEffect(() => {
    if (fields.length) {
      trigger?.('emails');
    }
  }, [fields.length, trigger]);

  const stringifyEmails = useCallback(() => {
    let emailsStr = '';
    getValues('emails')
      .slice()
      .reverse()
      .forEach((field) => (emailsStr += `${field.value}; `));
    setStringEmails(emailsStr.trim());
  }, [getValues]);

  const eventType = detail?.type;
  const eventDate = detail?.startDate && getEventDate(detail);

  return {
    children,
    checkThatGuestKidIsSelected,
    checkThatHostKidIsSelected,
    stringifyEmails,
    populateEmails,
    isEventStarted,
    stringEmails,
    eventType,
    eventDate,
    fields,
    remove,
  };
};
