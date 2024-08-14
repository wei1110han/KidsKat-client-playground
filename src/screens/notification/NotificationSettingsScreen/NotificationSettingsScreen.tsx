import {
  Container,
  Header,
  IconButton,
  Switch,
  Typography,
} from '@/components';
import { SafeAreaView, View } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { Options } from './components';
import { useData } from './useData';

import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation/helpers/Routes';
import { useState } from 'react';
import { User } from '@/bus/user';
import { useActionMiddleware } from '@/hooks';

const calculateIsOpenedReminders = (settings: User.UpdateSettingsForm) => {
  const keys: (keyof User.UpdateSettingsForm)[] = [
    'eventReminderOneDayBefore',
    'eventReminderOneHourBefore',
    'eventReminderOneWeekBefore',
  ];

  return keys.some(key => settings[key]);
};

export const NotificationSettingsScreen = ({
  navigation,
}: ProfileScreenProps<Routes.NOTIFICATION_SETTINGS>) => {
  const { form, onChange } = useData();

  const [isOpened, setIsOpened] = useState(calculateIsOpenedReminders(form));

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Notifications
        </Header>

        <View style={styles.fields}>
          <View style={styles.field}>
            <Typography type="subHeadlineSemiBold">
              Event invitations
            </Typography>
            <Switch
              onChange={useActionMiddleware(
                onChange('eventInvitationReceived'),
              )}
              value={form.eventInvitationReceived}
            />
          </View>

          <View style={styles.field}>
            <Typography type="subHeadlineSemiBold">Event replies</Typography>
            <Switch
              onChange={useActionMiddleware(onChange('eventReplyReceived'))}
              value={form.eventReplyReceived}
            />
          </View>

          <View style={styles.field}>
            <Typography type="subHeadlineSemiBold">Event reminders</Typography>
            <Switch
              onChange={useActionMiddleware(() => {
                setIsOpened(!isOpened);

                if (isOpened) {
                  onChange('eventReminderOneWeekBefore')(false);
                  onChange('eventReminderOneDayBefore')(false);
                  onChange('eventReminderOneHourBefore')(false);
                }
              })}
              value={isOpened}
            />
          </View>
        </View>

        <Options
          state={form}
          onToggle={useActionMiddleware(onChange)}
          isActive={isOpened}
        />
      </Container>
    </SafeAreaView>
  );
};
