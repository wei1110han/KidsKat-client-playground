import {
  ConfirmModal,
  Container,
  Header,
  IconButton,
  MenuCard,
  Typography,
} from '@/components';
import { SafeAreaView, TouchableOpacity, View } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import palette from '@/themes/palettes/light.palette';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation';
import { useData } from './useData';
import { styles } from './styles';
import { useState } from 'react';

export const ProfileSettingsScreen = ({
  navigation,
}: ProfileScreenProps<Routes.PROFILE_SETTINGS>) => {
  const { onLogout, isBought } = useData();
  const [isOpened, setIsOpened] = useState(false);

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small" style={styles.container}>
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Settings
        </Header>

        <View style={styles.content}>
          <View style={styles.options}>
            <MenuCard
              title="Notifications"
              onPress={() => navigation.navigate(Routes.NOTIFICATION_SETTINGS)}
            />
            <MenuCard
              title="Subscription"
              onPress={() => navigation.navigate(Routes.SUBSCRIPTION)}
              successful={isBought}
            />
            <MenuCard
              title="Contact us"
              onPress={() => navigation.navigate(Routes.SUPPORT_FORM)}
            />
          </View>

          <TouchableOpacity
            activeOpacity={0.6}
            onPress={() => setIsOpened(true)}>
            <Typography type="footnoteMedium">Sign out</Typography>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => navigation.navigate(Routes.PRIVACY_AND_TERMS)}
          style={styles.button}>
          <Typography color="tertiary" type="footnoteMedium">
            Privacy and Terms
          </Typography>
        </TouchableOpacity>
      </Container>

      <ConfirmModal
        title="Want to sign out?"
        onClose={() => setIsOpened(false)}
        onSubmit={onLogout}
        visible={isOpened}
      />
    </SafeAreaView>
  );
};
