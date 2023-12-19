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

export const NotificationSettingsScreen = ({
  navigation,
}: ProfileScreenProps<Routes.NOTIFICATION_SETTINGS>) => {
  const { form, onChange, onChangeReminderOptions } = useData();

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
              onChange={onChange('eventInvitations')}
              value={form.eventInvitations}
            />
          </View>

          <View style={styles.field}>
            <Typography type="subHeadlineSemiBold">Event replies</Typography>
            <Switch
              onChange={onChange('eventReplies')}
              value={form.eventReplies}
            />
          </View>

          <View style={styles.field}>
            <Typography type="subHeadlineSemiBold">Event reminders</Typography>
            <Switch
              onChange={onChange('eventReminders')}
              value={form.eventReminders}
            />
          </View>
        </View>

        <Options
          state={form.remindersOptions}
          onToggle={onChangeReminderOptions}
          isActive={form.eventReminders}
        />
      </Container>
    </SafeAreaView>
  );
};
