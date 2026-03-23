import { User, userActions, userSelectors } from '@/bus/user';
import { useAppDispatch, useAppStateListener } from '@/hooks';
import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import { checkNotificationPermissions, showToast } from '@/helpers';
import { isApiError } from '@/guards';
import { DEFAULT_VALUES } from './constants';
import { getForm, calculateIsOpenedReminders } from './helpers';

type ReminderSettings = Pick<
  User.UpdateSettingsForm,
  | 'eventReminderOneHourBefore'
  | 'eventReminderOneDayBefore'
  | 'eventReminderOneWeekBefore'
>;

export const useData = () => {
  const dispatch = useAppDispatch();

  const user = useSelector(userSelectors.getMe);

  const [form, setForm] = useState<User.UpdateSettingsForm>({
    ...DEFAULT_VALUES,
    ...getForm(user),
  });

  const [isPermissionsGranted, setPermissionsGranted] = useState(false);
  const [isOpenModal, setIsOpenModal] = useState(false);

  const previousReminderRef = useRef<ReminderSettings | null>(null);

  const isOpenReminder = calculateIsOpenedReminders(form);

  useEffect(() => {
    initialCheckAndUpdatePermissions();
  }, []);

  useEffect(() => {
    if (isPermissionsGranted) {
      setForm(getForm(user));
    }
  }, [user, isPermissionsGranted]);

  const onChange =
    (key: keyof User.UpdateSettingsForm) => async (value: boolean) => {
      if (!isPermissionsGranted) {
        setIsOpenModal(true);
        return;
      }

      const prevForm = form;
      setForm((prev) => ({ ...prev, [key]: value }));

      const response = await dispatch(
        userActions.updateSettingsAsync({ [key]: value }),
      ).unwrap();

      if (isApiError(response)) {
        setForm(prevForm);
        showToast({
          title: response.error?.message,
          type: 'error',
          position: 'bottom',
        });
      }
    };

  const onSelectReminder = async (key: keyof ReminderSettings) => {
    if (!isPermissionsGranted) {
      setIsOpenModal(true);
      return;
    }

    const updates: ReminderSettings = {
      eventReminderOneHourBefore: form.eventReminderOneHourBefore,
      eventReminderOneDayBefore: form.eventReminderOneDayBefore,
      eventReminderOneWeekBefore: form.eventReminderOneWeekBefore,
      [key]: !form[key],
    };

    const allDisabled = Object.values(updates).every(update => !update);

    if (allDisabled) {
      previousReminderRef.current = {
        eventReminderOneHourBefore: form.eventReminderOneHourBefore,
        eventReminderOneDayBefore: form.eventReminderOneDayBefore,
        eventReminderOneWeekBefore: form.eventReminderOneWeekBefore,
      };
    }

    setForm((prev) => ({ ...prev, ...updates }));
    await dispatch(userActions.updateSettingsAsync(updates)).unwrap();
  };

  const onChangeReminderSwitch = async () => {
    if (!isPermissionsGranted) {
      setIsOpenModal(true);
      return;
    }

    if (isOpenReminder) {
      previousReminderRef.current = {
        eventReminderOneHourBefore: form.eventReminderOneHourBefore,
        eventReminderOneDayBefore: form.eventReminderOneDayBefore,
        eventReminderOneWeekBefore: form.eventReminderOneWeekBefore,
      };

      const updates: ReminderSettings = {
        eventReminderOneHourBefore: false,
        eventReminderOneDayBefore: false,
        eventReminderOneWeekBefore: false,
      };

      setForm((prev) => ({ ...prev, ...updates }));
      await dispatch(userActions.updateSettingsAsync(updates)).unwrap();
    } else {
      const restored: ReminderSettings = previousReminderRef.current ?? {
        eventReminderOneHourBefore: true,
        eventReminderOneDayBefore: false,
        eventReminderOneWeekBefore: false,
      };

      setForm((prev) => ({ ...prev, ...restored }));
      await dispatch(userActions.updateSettingsAsync(restored)).unwrap();
    }
  };

  const initialCheckAndUpdatePermissions = async () => {
    const granted = await checkNotificationPermissions();
    setPermissionsGranted(granted);
    if (!granted) {
      setIsOpenModal(true);
      setForm({ ...DEFAULT_VALUES });
    }
  };

  const retryCheckAndUpdatePermission = async () => {
    setIsOpenModal(false);
    const granted = await checkNotificationPermissions();
    setPermissionsGranted(granted);
    if (!granted) {
      setIsOpenModal(true);
      setForm({ ...DEFAULT_VALUES });
    }
  };

  useAppStateListener(retryCheckAndUpdatePermission);

  return {
    form,
    onChange,
    isOpenReminder,
    onChangeReminderSwitch,
    onSelectReminder,
    isOpenModal,
    onCloseModal: () => setIsOpenModal(false),
  };
};
