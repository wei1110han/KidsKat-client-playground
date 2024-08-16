import {
  FlatList,
  SafeAreaView,
  View,
  useWindowDimensions,
} from 'react-native';
import { useData } from './useData';

import {
  ChildCard,
  Container,
  FamilyCard,
  Header,
  IconButton,
  Loader,
  PrimaryButton,
  SecondaryButton,
  Tags,
  Typography,
} from '@/components';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import ClockIcon from '@/assets/icons/clock.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import SearchIcon from '@/assets/icons/search.svg';
import MessageIcon from '@/assets/icons/message.svg';
import SadDogIcon from '@/assets/icons/sad-dog.svg';

import { FriendScreenProps } from '@/navigation/navigators/client/navigators';

import palette from '@/themes/palettes/light.palette';

import { TagForm } from './components';
import { Child } from '@/bus/child';
import { badgeStyles } from '@/themes/badgeStyles';
import { Routes } from '@/navigation/helpers/Routes';
import { getStyles } from './styles';
import { useMemo } from 'react';
import { Share } from 'react-native';
import { useActionMiddleware } from '@/hooks';

export const FriendListScreen = ({
  navigation,
}: FriendScreenProps<Routes.FRIEND_LIST>) => {
  const {
    isLoading,
    items,
    modalState,
    setModalState,
    tags,
    selectedTag,
    setSelectedTag,
    friendshipNotifications,
    fullItems,
  } = useData();

  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  const count = useMemo(
    () =>
      friendshipNotifications.length > 99
        ? '99+'
        : friendshipNotifications.length,
    [friendshipNotifications],
  );

  const onShare = () => {
    Share.share({
      message:
        'Hi, I found this app called KidsKat to plan playdates! It works really well! Do you want to give it a try? You can connect with me using my phone number.',
      url: 'https://www.kidskat.net/',
    });
  };

  return (
    <>
      <Loader visible={isLoading} />
      <SafeAreaView style={styles.wrapper}>
        <Container gap="small">
          <Header
            leftIcon={
              <IconButton onPress={navigation.goBack}>
                <BackArrowIcon color={palette.text.default} />
              </IconButton>
            }
            rightIcon={
              <View style={styles.icons}>
                <IconButton
                  padding={0}
                  onPress={useActionMiddleware(() =>
                    navigation.navigate(Routes.AUTH_FRIEND_LIST),
                  )}>
                  <PlusIcon color={palette.text.hints} />
                </IconButton>
                <IconButton
                  padding={4}
                  onPress={() => navigation.navigate(Routes.FRIEND_INVITE_LIST)}
                  style={badgeStyles.wrapper}>
                  <View style={badgeStyles.content}>
                    <ClockIcon color={palette.text.hints} />
                    {!!count && (
                      <View style={badgeStyles.badge}>
                        <Typography
                          type="badge"
                          color="white"
                          style={{ lineHeight: 16.5 }}>
                          {count}
                        </Typography>
                      </View>
                    )}
                  </View>
                </IconButton>
              </View>
            }>
            Friends
          </Header>
        </Container>
        <Tags
          hasFriends={!!fullItems.length}
          isEditable
          selected={selectedTag}
          tags={tags}
          onPressEditTag={tag => setModalState({ visible: true, id: tag.id })}
          onPressAddTag={() => setModalState({ visible: true, id: null })}
          onSelectTag={setSelectedTag}
        />

        <FlatList
          contentContainerStyle={styles.listContainer}
          style={styles.list}
          data={items as any[]}
          keyExtractor={({ id }, i) => `${id}-${i}`}
          renderItem={({ item }) =>
            selectedTag ? (
              <Container gap="small">
                <ChildCard
                  onPress={() =>
                    navigation.navigate(Routes.FAMILY_NAVIGATOR, {
                      id: (item as unknown as Child.Item)?.familyId || 0,
                    })
                  }
                  child={item as unknown as Child.Item}
                  isGoNext
                />
              </Container>
            ) : (
              <FamilyCard
                onPress={() =>
                  navigation.navigate(Routes.FAMILY_NAVIGATOR, { id: item.id })
                }
                onAdd={() => {}}
                family={item}
              />
            )
          }
          ListEmptyComponent={
            isLoading ? null : (
              <View style={styles.empty}>
                <SadDogIcon style={styles.emptyIcon} />
                <Typography type="bodySmall" color="secondary">
                  No friends yet!
                </Typography>

                <View style={styles.emptyButtons}>
                  <PrimaryButton
                    rightIcon={SearchIcon}
                    onPress={() =>
                      navigation.navigate(Routes.AUTH_FRIEND_LIST)
                    }>
                    Search friend
                  </PrimaryButton>

                  <SecondaryButton onPress={onShare} rightIcon={MessageIcon}>
                    Invite friend to KidsKat
                  </SecondaryButton>
                </View>
              </View>
            )
          }
        />
        {!!items?.length && (
          <Container style={styles.footer}>
            <Container>
              <SecondaryButton onPress={onShare} rightIcon={MessageIcon}>
                Invite friend to KidsKat
              </SecondaryButton>
            </Container>
          </Container>
        )}

        <TagForm
          {...modalState}
          onClose={() => setModalState({ visible: false, id: null })}
        />
      </SafeAreaView>
    </>
  );
};
