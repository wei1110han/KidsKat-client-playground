import { Event } from '@/bus/event';
import { yupResolver } from '@hookform/resolvers/yup';

import { useEffect, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import { schema } from './validate';
import { useCreate } from './useCreate';
import { useUpdate } from './useUpdate';

import { useSelector } from 'react-redux';
import { uiSelectors } from '@/bus/ui';
import { dateActions, dateSelectors } from '@/bus/date';
import { Routes } from '@/navigation/helpers/Routes';
import { getCurrentRoute } from '@/navigation/helpers/RootNavigator';
import moment from 'moment';
import { familySelectors } from '@/bus/family';
import { refreshSelectors } from '@/bus/refresh';
import { useActionMiddleware, useAppDispatch } from '@/hooks';

const START_TIME = '13:00:00';
const END_TIME = '15:00:00';

const getDate = (selectedDate: string) => {
  const currentDate = selectedDate ? moment(selectedDate) : moment();

  return {
    startDate: moment(
      `${currentDate.format('YYYY-MM-DD')}T${START_TIME}`,
    ).toDate(),
    endDate: moment(`${currentDate.format('YYYY-MM-DD')}T${END_TIME}`).toDate(),
  };
};

interface Args {
  visible: boolean;
  onClose: (id: number) => void;
  onGlobalClose?: () => void;
  id?: number;
  initialType?: Event.Types;
}

export const useData = ({ onClose, onGlobalClose, visible, id, initialType }: Args) => {
  const dispatch = useAppDispatch();
  const [step, setStep] = useState(0);
  const today = useSelector(refreshSelectors.getDate);
  const family = useSelector(familySelectors.getMyDetail);
  const currentRoute = getCurrentRoute();
  const selectedDate = useSelector(
    dateSelectors.getSelectedDate(currentRoute ?? Routes.EMPTY),
  );

  const isLoading = useSelector(uiSelectors.getLoading('event_actions'));

  const children = useMemo(() => family?.kids || [], [family]);

  const {
    onPreCreate,
    pendingCreateData,
    onCreateNotifyChoice,
    onCreateNotifyDismiss,
  } = useCreate(onClose, onGlobalClose);
  const {
    onPreUpdate,
    defaultValues,
    confirmModalState,
    setConfirmModalState,
    pendingUpdateData,
    onUpdateNotifyChoice,
    onUpdateNotifyDismiss,
  } = useUpdate({ onClose, onGlobalClose, id });

  const DEFAULT_VALUES: Event.Form = {
    type: initialType || '',
    location: '',
    date: getDate(selectedDate),
    capacity: 100,
    note: '',
    hostKids: children[0] ? [children[0].id] : [],
    guestKids: [],
    eventIcon: 0,
    emails: [],
  };

  const {
    control,
    reset,
    trigger,
    formState: { isValid, isDirty },
    handleSubmit,
    watch,
    getValues,
  } = useForm<Event.Form>({
    defaultValues: DEFAULT_VALUES,
    resolver: yupResolver(schema),
    mode: 'onChange',
  });

  const setDefault = () => {
    reset(id ? defaultValues || DEFAULT_VALUES : DEFAULT_VALUES);
  };

  useEffect(() => {
    if (visible) {
      setDefault();
    } else {
      dispatch(dateActions.saveCalendar(today));
    }
  }, [visible, defaultValues]);

  useEffect(() => {
    setStep(visible ? (id || initialType ? 2 : 1) : 0);
  }, [visible, id, initialType]);

  const notifyModalVisible = !!pendingCreateData || !!pendingUpdateData;
  const onNotifyChoice = (notifyFriends: boolean) => {
    if (pendingCreateData) {
      onCreateNotifyChoice(notifyFriends);
      return;
    }
    if (pendingUpdateData) {
      onUpdateNotifyChoice(notifyFriends);
    }
  };
  const onNotifyDismiss = () => {
    onCreateNotifyDismiss();
    onUpdateNotifyDismiss();
  };

  return {
    isLoading,
    control,
    onSubmit: handleSubmit(useActionMiddleware(id ? onPreUpdate : onPreCreate)),
    isValid,
    confirmModalState,
    setConfirmModalState,
    notifyModalVisible,
    onNotifyChoice,
    onNotifyDismiss,
    reset,
    step,
    setStep,
    setDefault,
    watch,
    getValues,
    trigger,
    isDirty: !id || isDirty,
  };
};
