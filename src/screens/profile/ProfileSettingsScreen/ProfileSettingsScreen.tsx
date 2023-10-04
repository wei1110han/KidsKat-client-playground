import {
  Container,
  Header,
  IconButton,
  MenuCard,
  TertiaryButton,
  Typography,
} from '@/components';
import { SafeAreaView, TouchableOpacity, View } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import palette from '@/themes/palettes/light.palette';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation';
import { useData } from './useData';
import { styles } from './styles';

export const ProfileSettingsScreen = ({
  navigation,
}: ProfileScreenProps<Routes.PROFILE_SETTINGS>) => {
  const { onLogout } = useData();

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
            <MenuCard title="Notifications" onPress={() => {}} />
            <MenuCard title="Subscription" onPress={() => {}} />
            <MenuCard title="Contact us" onPress={() => {}} />
          </View>

          <TouchableOpacity activeOpacity={0.6} onPress={onLogout}>
            <Typography type="footnoteMedium">Sign out</Typography>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          activeOpacity={0.6}
          onPress={() => {}}
          style={styles.button}>
          <Typography color="tertiary" type="footnoteMedium">
            Privacy and Terms
          </Typography>
        </TouchableOpacity>
      </Container>
    </SafeAreaView>
  );
};
