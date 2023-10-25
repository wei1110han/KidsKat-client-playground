import { Container, Header, IconButton, TertiaryButton } from '@/components';
import { SafeAreaView } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import TrashIcon from '@/assets/icons/trash.svg';

import palette from '@/themes/palettes/light.palette';
import { ClientScreenProps } from '@/navigation/navigators/client';
import { Routes } from '@/navigation';

export const NotificationListScreen = ({
  navigation,
}: ClientScreenProps<Routes.NOTIFICATION_LIST>) => {
  return (
    <SafeAreaView>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }
          rightIcon={
            <TertiaryButton
              rightIcon={TrashIcon}
              onPress={() => {}}
              size="small">
              Clear all
            </TertiaryButton>
          }>
          Notifications
        </Header>
      </Container>
    </SafeAreaView>
  );
};
