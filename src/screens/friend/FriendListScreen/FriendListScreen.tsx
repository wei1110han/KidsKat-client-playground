import {
  FlatList,
  SafeAreaView,
  View,
  useWindowDimensions,
} from 'react-native';
import { useData } from './useData';

import {
  BadgeButton,
  ChildCard,
  Container,
  FamilyCard,
  Header,
  IconButton,
  Loader,
  Tags,
  Typography,
} from '@/components';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import NotificationIcon from '@/assets/icons/notification.svg';
import PlusIcon from '@/assets/icons/plus.svg';

import Icon from './assets/icon.svg';

import { FriendScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation';
import palette from '@/themes/palettes/light.palette';
import { getStyles } from './styles';
import { useCallback } from 'react';
import { Friend } from '@/bus/friend';
import { Family } from '@/bus/family';
import { TagForm } from './components';
import { Child } from '@/bus/child';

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
    invites,
  } = useData();

  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  const transformFamily = useCallback(
    (family: Friend.Item): Family.Item => ({
      ...family,
      kidsCount: family.kids.length,
      parentsCount: family.parents.length,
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
          }
          rightIcon={
            <View style={styles.icons}>
              <BadgeButton
                padding={4}
                icon={<NotificationIcon color={palette.text.hints} />}
                count={invites.incoming.length}
                onPress={() => navigation.navigate(Routes.FRIEND_INVITE_LIST)}
              />

              <IconButton
                padding={0}
                onPress={() => navigation.navigate(Routes.AUTH_FRIEND_LIST)}>
                <PlusIcon color={palette.text.hints} />
              </IconButton>
            </View>
          }>
          Friends
        </Header>
      </Container>
      <Tags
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
        data={items}
        keyExtractor={({ id }) => `${id}`}
        renderItem={({ item }) =>
          selectedTag ? (
            <Container gap="small">
              <ChildCard
                child={item as unknown as Child.Item}
                onPressEdit={() => {}}
              />
            </Container>
          ) : (
            <FamilyCard
              onPress={() =>
                navigation.navigate(Routes.FAMILY_NAVIGATOR, { id: item.id })
              }
              onAdd={() => {}}
              family={transformFamily(item)}
            />
          )
        }
        ListEmptyComponent={
          <View style={styles.empty}>
            <Icon />
            <Typography type="headline">No friends yet!</Typography>
            <Typography
              style={styles.emptySubTitle}
              type="footnote"
              color="tertiary">
              Click “+” in the upper right corner to{'\n'}connect with other
              families!
            </Typography>
          </View>
        }
      />

      <Loader visible={isLoading} />

      <TagForm
        {...modalState}
        onClose={() => setModalState({ visible: false, id: null })}
      />
    </SafeAreaView>
  );
};
