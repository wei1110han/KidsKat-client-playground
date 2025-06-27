import { User, userActions, userSelectors } from '@/bus/user';
import { useAppDispatch, useDebounce } from '@/hooks';
import { useEffect, useMemo, useState } from 'react';
import { useAppStateListener } from '@/hooks';
import { useSelector } from 'react-redux';
import { checkNotificationPermissions } from '@/helpers';
import { DEFAULT_VALUES, DEFAULT_ENABLED_VALUES } from './constants';
import { getForm, calculateIsOpenedReminders } from './helpers';

export const useData = () => {
  const dispatch = useAppDispatch();

  const user = useSelector(userSelectors.getMe);

  const [form, setForm] = useState<User.UpdateSettingsForm>({
    ...DEFAULT_VALUES,
    ...getForm(user),
  });

  const [isPermissionsGranted, setPermissionsGranted] = useState(false);

  const [isOpenReminder, setIsOpenReminder] = useState(
    calculateIsOpenedReminders(form),
  );

  const [isOpenModal, setIsOpenModal] = useState(false);

  const wasUpdated = useMemo(() => {
    const initialForm = getForm(user);

    try {
      return JSON.stringify(initialForm) !== JSON.stringify(form);
    } catch (e) {
      console.log('stringify error', e);
    }

    return false;
  }, [user, form]);

  const debouncedForm = useDebounce(form, 1);

  useEffect(() => {
    if (!wasUpdated) return;

    dispatch(userActions.updateSettingsAsync(debouncedForm));
  }, [debouncedForm]);

  useEffect(() => {
    initialCheckAndUpdatePermissions();
  }, []);

  useEffect(() => {
    setIsOpenReminder(calculateIsOpenedReminders(form));
  }, [form]);

  const onChange = (key: keyof User.UpdateSettingsForm) => (value: boolean) => {
    if (!isPermissionsGranted) {
      onOpenModal();
      return;
    }
    setForm(prev => ({ ...prev, [key]: value }));
  };

  const onChangeReminderSwitch = () => {
    if (!isPermissionsGranted) {
      onOpenModal();
      return;
    }

    setIsOpenReminder(!isOpenReminder);

    if (isOpenReminder) {
      onChange('eventReminderOneWeekBefore')(false);
      onChange('eventReminderOneDayBefore')(false);
      onChange('eventReminderOneHourBefore')(false);
    }
  };

  const initialCheckAndUpdatePermissions = async () => {
    const isPermissionsGrantedCheck = await checkNotificationPermissions();
    setPermissionsGranted(isPermissionsGrantedCheck);
    if (!isPermissionsGrantedCheck) {
      onOpenModal();
      setForm({ ...DEFAULT_VALUES });
    }
  };

  const retryCheckAndUpdatePermission = async () => {
    onCloseModal();
    const isPermissionsGrantedCheck = await checkNotificationPermissions();

    if (isPermissionsGranted && isPermissionsGrantedCheck) {
      return;
    }

    setPermissionsGranted(isPermissionsGrantedCheck);

    if (!isPermissionsGrantedCheck) {
      onOpenModal();
      setForm({ ...DEFAULT_VALUES });
      return;
    }

    setForm({ ...DEFAULT_ENABLED_VALUES });
  };

  const onCloseModal = () => {
    setIsOpenModal(false);
  };

  const onOpenModal = () => {
    setIsOpenModal(true);
  };

  useAppStateListener(retryCheckAndUpdatePermission);

  return {
    onChange,
    onChangeReminderSwitch,
    isOpenReminder,
    setIsOpenReminder,
    form,
    setForm,
    isOpenModal,
    onCloseModal,
  };
};
