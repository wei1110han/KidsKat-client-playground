import { User, userActions, userSelectors } from '@/bus/user';
import { useAppDispatch, useDebounce } from '@/hooks';
import { useEffect, useMemo, useState } from 'react';
import { useAppStateListener } from '@/hooks';
import { useSelector } from 'react-redux';
import { checkNotificationPermissions } from '@/helpers';
import {
  DEFAULT_VALUES,
  DEFAULT_ENABLED_VALUES,
  REMINDER_SETTINGS_KEYS,
} from './constants';
import {
  getForm,
  calculateIsOpenedReminders,
  areReminderSettingsDisabled,
} from './helpers';

export const useData = () => {
  const dispatch = useAppDispatch();

  const user = useSelector(userSelectors.getMe);
  const [didInit, setDidInit] = useState(false);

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
    const hasOpenReminder = calculateIsOpenedReminders(form);
    if (!hasOpenReminder && isOpenReminder) {
      saveCurrentReminderSettings();
    }
    setIsOpenReminder(hasOpenReminder);
  }, [form, isOpenReminder]);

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

    toggleReminderState();
  };

  const toggleReminderState = () => {
    setIsOpenReminder(prevState => {
      if (prevState) {
        saveCurrentReminderSettings();
        disableAllReminders();
      } else {
        restorePreviousReminderSettings();
      }
      return !prevState;
    });
  };

  const saveCurrentReminderSettings = () => {
    dispatch(
      userActions.savePreviousReminderSettings({
        eventReminderOneDayBefore: form.eventReminderOneDayBefore,
        eventReminderOneHourBefore: form.eventReminderOneHourBefore,
        eventReminderOneWeekBefore: form.eventReminderOneWeekBefore,
      }),
    );
  };

  const disableAllReminders = () => {
    onChange('eventReminderOneWeekBefore')(false);
    onChange('eventReminderOneDayBefore')(false);
    onChange('eventReminderOneHourBefore')(false);
  };

  const restorePreviousReminderSettings = () => {
    if (!user?.previousReminderSettings) {
      setForm(prev => ({
        ...prev,
        eventReminderOneDayBefore: true,
        eventReminderOneHourBefore: true,
        eventReminderOneWeekBefore: true,
      }));
      return;
    }

    const allDisabledInReminderSettings = areReminderSettingsDisabled(
      user.previousReminderSettings,
    );

    const updatedForm = { ...form };

    REMINDER_SETTINGS_KEYS.forEach(key => {
      updatedForm[key] = allDisabledInReminderSettings
        ? true
        : user.previousReminderSettings?.[key] ?? false;
    });

    setForm(updatedForm);
  };

  const initialCheckAndUpdatePermissions = async () => {
    const isPermissionsGrantedCheck = await checkNotificationPermissions();
    setPermissionsGranted(isPermissionsGrantedCheck);
    setDidInit(true);
    if (!isPermissionsGrantedCheck) {
      onOpenModal();
      setForm({ ...DEFAULT_VALUES });
    }
  };

  const retryCheckAndUpdatePermission = async () => {
    onCloseModal();
    const isPermissionsGrantedCheck = await checkNotificationPermissions();

    if ((isPermissionsGranted && isPermissionsGrantedCheck) || !didInit) {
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
