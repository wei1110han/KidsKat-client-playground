import {
  Container,
  FamilyCard,
  Header,
  IconButton,
  InviteCard,
  Loader,
  Typography,
} from '@/components';
import { FlatList, SafeAreaView, View } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import { FriendScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation';
import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { useCallback } from 'react';
import { Invite } from '@/bus/invite';
import { Family } from '@/bus/family';
import { styles } from './styles';

export const FriendInviteListScreen = ({
  navigation,
}: FriendScreenProps<Routes.FRIEND_INVITE_LIST>) => {
  const { incoming, outgoing, isLoading, onAccept, onDecline } = useData();

  const transformObject = useCallback(
    (invite: Invite.Item): Family.Item => ({
      friendshipStatus: invite.status,
      nickname: invite.familyNickname,
      id: invite.id,
    }),
    [],
  );

  return (
    <SafeAreaView style={styles.wrapper}>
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

      <FlatList
        style={styles.list}
        data={incoming}
        keyExtractor={({ id }) => `${id}`}
        renderItem={({ item }) => (
          <InviteCard
            invite={item}
            onAccept={() => onAccept(item)}
            onDecline={() => onDecline(item)}
          />
        )}
        ListFooterComponent={
          outgoing.length ? (
            <>
              <Container
                isMargin
                style={[styles.footer, !!incoming.length && styles.divider]}>
                <Typography type="subHeadlineSemiBold">
                  Your requests
                </Typography>
              </Container>
              <View style={styles.section}>
                {outgoing.map(family => (
                  <FamilyCard
                    key={family.id}
                    onAdd={() => {}}
                    family={transformObject(family)}
                  />
                ))}
              </View>
            </>
          ) : null
        }
      />
      <Loader visible={isLoading} />
    </SafeAreaView>
  );
};
