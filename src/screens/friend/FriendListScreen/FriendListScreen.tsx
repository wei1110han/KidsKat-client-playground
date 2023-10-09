import { SafeAreaView } from 'react-native';
import { useData } from './useData';

import { Container, Header, IconButton } from '@/components';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import MessageIcon from '@/assets/icons/message.svg';

import { FriendScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation';
import palette from '@/themes/palettes/light.palette';

export const FriendListScreen = ({
  navigation,
}: FriendScreenProps<Routes.FRIEND_LIST>) => {
  const { isLoading, items } = useData();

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
            <IconButton
              padding={4}
              onPress={() => navigation.navigate(Routes.FRIEND_INVITE_LIST)}>
              <MessageIcon color={palette.text.default} />
            </IconButton>
          }>
          Friends
        </Header>
      </Container>
    </SafeAreaView>
  );
};
