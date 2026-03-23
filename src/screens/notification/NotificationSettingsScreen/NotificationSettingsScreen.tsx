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
import { useData } from './useData';

import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation/helpers/Routes';
import { useActionMiddleware } from '@/hooks';
import { NotificationOpenSettingsModal } from './components/NotificationOpenSettingsModal/NotificationOpenSettingsModal';
import { NotificationCard } from './components/NotificationCard';
import { Options } from './components';

export const NotificationSettingsScreen = ({
  navigation,
}: ProfileScreenProps<Routes.NOTIFICATION_SETTINGS>) => {
  const { form, onChange, isOpenReminder, onChangeReminderSwitch, onSelectReminder, isOpenModal, onCloseModal } = useData();

  return (
    <SafeAreaView style={styles.wrapper}>
      <NotificationOpenSettingsModal
        visible={isOpenModal}
        onClose={onCloseModal}
      />
      <Container gap="small" style={styles.wrapper}>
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
            <Typography type="subHeadlineSemiBold">Friend requests</Typography>
            <Switch
              onChange={useActionMiddleware(onChange('friendRequestsEnabled'))}
              value={form.friendRequestsEnabled}
            />
          </View>

          <View style={styles.field}>
            <Typography type="subHeadlineSemiBold">Events</Typography>
            <Switch
              onChange={useActionMiddleware(onChange('eventsEnabled'))}
              value={form.eventsEnabled}
            />
          </View>

          <View style={styles.field}>
            <Typography type="subHeadlineSemiBold">Reminders</Typography>
            <Switch
              onChange={useActionMiddleware(onChangeReminderSwitch)}
              value={isOpenReminder}
            />
          </View>
        </View>

        <Options
          state={form}
          onSelect={onSelectReminder}
          isActive={isOpenReminder}
        />

        <View style={styles.card}>
          <NotificationCard />
        </View>
      </Container>
    </SafeAreaView>
  );
};
