import {
  Container,
  Header,
  IconButton,
  Switch,
  Typography,
} from '@/components';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { Options } from './components';
import { useData } from './useData';

import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation/helpers/Routes';
import { useActionMiddleware } from '@/hooks';
import { NotificationOpenSettingsModal } from './components/NotificationOpenSettingsModal/NotificationOpenSettingsModal';
import { NotificationCard } from './components/NotificationCard';

export const NotificationSettingsScreen = ({
  navigation,
}: ProfileScreenProps<Routes.NOTIFICATION_SETTINGS>) => {
  const {
    form,
    onChange,
    isOpenReminder,
    onChangeReminderSwitch,
    isOpenModal,
    onCloseModal,
  } = useData();

  return (
    <SafeAreaView style={styles.wrapper}>
      <NotificationOpenSettingsModal
        visible={isOpenModal}
        onClose={onCloseModal}
      />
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
              onChange={useActionMiddleware(onChangeReminderSwitch)}
              value={isOpenReminder}
            />
          </View>
        </View>

        <Options
          state={form}
          onToggle={useActionMiddleware(onChange)}
          isActive={isOpenReminder}
        />

        <NotificationCard isOpenReminder={isOpenReminder} />
      </Container>
    </SafeAreaView>
  );
};
