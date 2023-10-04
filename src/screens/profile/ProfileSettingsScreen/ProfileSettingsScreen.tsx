import { Container, Header, IconButton, Typography } from '@/components';
import { SafeAreaView, TouchableOpacity } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import palette from '@/themes/palettes/light.palette';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation';
import { useData } from './useData';

export const ProfileSettingsScreen = ({
  navigation,
}: ProfileScreenProps<Routes.PROFILE_SETTINGS>) => {
  const { onLogout } = useData();

  return (
    <SafeAreaView>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Settings
        </Header>

        <TouchableOpacity activeOpacity={0.6} onPress={onLogout}>
          <Typography type="footnoteMedium">Sign out</Typography>
        </TouchableOpacity>
      </Container>
    </SafeAreaView>
  );
};
