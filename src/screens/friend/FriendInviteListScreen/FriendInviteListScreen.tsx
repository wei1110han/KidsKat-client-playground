import {
  Container,
  FamilyCard,
  Header,
  IconButton,
  NotificationCard,
  Typography,
} from '@/components';
import {
  FlatList,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import FaceIcon from '@/assets/icons/toast/calm-face.svg';
import { FriendScreenProps } from '@/navigation/navigators/client/navigators';

import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { useCallback } from 'react';
import { Invite } from '@/bus/invite';
import { Family } from '@/bus/family';
import { styles } from './styles';
import { Routes } from '@/navigation/helpers/Routes';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const FriendInviteListScreen = ({
  navigation,
}: FriendScreenProps<Routes.FRIEND_INVITE_LIST>) => {
  const { notifications, outgoing, onRemove } = useData();

  const { height } = useWindowDimensions();
  const { top, bottom } = useSafeAreaInsets();

  const transformObject = useCallback(
    (invite: Invite.Item): Family.Item => ({
      friendshipStatus: invite.status,
      nickname: invite.familyNickname,
      id: invite.id,
      kids: [],
      parents: [],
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
        contentContainerStyle={styles.container}
        data={notifications}
        keyExtractor={({ id }) => `${id}`}
        renderItem={({ item }) => (
          <Container>
            <NotificationCard
              notification={item}
              onPressOnEvent={() => {}}
              onRemove={() => onRemove(item.id)}
            />
          </Container>
        )}
        ListEmptyComponent={
          !outgoing.length && !notifications.length ? (
            <View
              style={[styles.empty, { height: height - top - bottom - 120 }]}>
              <FaceIcon />
              <Typography type="bodySmall" color="secondary">
                No requests
              </Typography>
            </View>
          ) : (
            <></>
          )
        }
        ListFooterComponent={
          outgoing.length ? (
            <>
              <Container
                isMargin
                style={[
                  styles.footer,
                  !!notifications.length && styles.divider,
                ]}>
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
    </SafeAreaView>
  );
};
