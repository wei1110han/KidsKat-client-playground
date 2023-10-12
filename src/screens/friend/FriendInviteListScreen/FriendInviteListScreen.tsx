import { Container, Header, IconButton, Loader } from '@/components';
import { SafeAreaView } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import { FriendScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation';
import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';

export const FriendInviteListScreen = ({
  navigation,
}: FriendScreenProps<Routes.FRIEND_INVITE_LIST>) => {
  const { incoming, outgoing, isLoading } = useData();

  console.log(incoming, outgoing);

  return (
    <SafeAreaView>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Pending requests
        </Header>
      </Container>

      {isLoading && <Loader />}
    </SafeAreaView>
  );
};
