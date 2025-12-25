import {
  FlatList,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import React, { useCallback, useMemo, useState } from 'react';

import {
  ConfirmModal,
  Container,
  FamilyDetailModal,
  GroupFormModal,
  Groups,
  Header,
  IconButton,
  Loader,
  PrimaryButton,
  ShareGroupCard,
  Tags,
  Typography,
} from '@/components';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import ClockIcon from '@/assets/icons/clock.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import SearchIcon from '@/assets/icons/search.svg';
import SadDogIcon from '@/assets/icons/sad-dog.svg';

import { FriendScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation/helpers/Routes';

import { badgeStyles } from '@/themes/badgeStyles';
import palette from '@/themes/palettes/light.palette';

import { useActionMiddleware, useModalState } from '@/hooks';
import { RenderItem } from './components/RenderItem';
import { getStyles } from './styles';
import { useData } from './useData';
import { TagForm } from './components';
import EditButtonsBlock from './components/EditButtonsBlock/EditButtonsBlock';

type ModalTypes = 'confirm';

export const FriendListScreen = ({
  navigation,
  route,
}: FriendScreenProps<Routes.FRIEND_LIST>) => {
  const [familyId, setFamilyId] = useModalState<number>({
    defaultValue: 0,
    close: () => 0,
  });

  const [modalType, setModalType] = useState<ModalTypes | ''>('');

  const {
    myFamilyId,
    isLoading,
    items,
    focusRef,
    preselectRef,
    modalState,
    setModalState,
    groupModalState,
    setGroupModalState,
    handleOnFocus,
    handleOnPreselect,
    hasFriends,
    tags,
    groups,
    selectedItem,
    setSelectedItem,
    friendshipNotifications,
    fullItems,
    isMine,
    onLeave,
    hasContent,
    ownerId,
  } = useData({ route });

  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  const count = useMemo(
    () =>
      friendshipNotifications.length > 99
        ? '99+'
        : friendshipNotifications.length,
    [friendshipNotifications],
  );

  const selectedGroup = useMemo(
    () =>
      groups.find(
        ({ id }) => selectedItem?.type === 'group' && id === selectedItem?.id,
      ),
    [selectedItem, groups],
  );

  const handleTapOnTag = useCallback(() => {
    const findItem = tags.find(({ id }) => id === selectedItem?.id)!;
    setModalState({ visible: true, id: findItem.id });
  }, [selectedItem, tags]);

  const handleTapOnGroup = useCallback(() => {
    const findItem = groups.find(({ id }) => id === selectedItem?.id)!;
    setGroupModalState({ visible: true, id: findItem.id });
  }, [selectedItem, groups]);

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

        <View style={hasContent ? styles.hasContent : styles.hasNoContent}>
          <Groups
            isEditable
            isMine={isMine}
            isShownAllBtn={hasFriends}
            selected={selectedItem}
            groups={groups}
            containerStyle={styles.itemContent}
            onFocus={focus => (focusRef.current = focus)}
            onPreselect={preselect => (preselectRef.current = preselect)}
            onPressAddGroup={() =>
              setGroupModalState({ visible: true, id: null })
            }
            onSelectGroup={group =>
              setSelectedItem(group ? { id: group.id, type: 'group' } : null)
            }
          />

          {groups?.length ? <View style={styles.itemOffset} /> : null}

          {fullItems.length ? (
            <Tags
              isEditable
              hasFriends={!!fullItems.length}
              selected={selectedItem}
              containerStyle={styles.itemContent}
              tags={tags}
              onPressAddTag={() => setModalState({ visible: true, id: null })}
              onSelectTag={tag =>
                setSelectedItem(tag ? { id: tag.id, type: 'tag' } : null)
              }
              onUnFocus={() => handleOnFocus(null)}
            />
          ) : null}

          <EditButtonsBlock
            isMine={isMine}
            selectedItem={selectedItem?.type}
            onTapOnTag={handleTapOnTag}
            onTapOnGroup={handleTapOnGroup}
            onTapOnLeaveGroup={() => setModalType('confirm')}
          />

          {selectedGroup && <ShareGroupCard groupToShare={selectedGroup} />}
        </View>

        <FlatList
          contentContainerStyle={styles.listContainer}
          style={styles.list}
          data={items as any[]}
          keyExtractor={({ id }, i) => `${id}-${i}`}
          renderItem={({ item }) => (
            <RenderItem
              item={item}
              myFamilyId={myFamilyId}
              selectedItem={selectedItem}
              navigation={navigation}
              setFamilyId={setFamilyId}
              ownerId={ownerId}
            />
          )}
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
                </View>
              </View>
            )
          }
        />

        <TagForm
          {...modalState}
          onClose={() => setModalState({ visible: false, id: null })}
        />

        <GroupFormModal
          {...groupModalState}
          onFocus={handleOnFocus}
          onPreselect={handleOnPreselect}
          onClose={() => setGroupModalState({ visible: false, id: null })}
        />

        <FamilyDetailModal
          id={familyId}
          onClose={() => setFamilyId(0)}
          visible={!!familyId}
        />

        <ConfirmModal
          visible={modalType === 'confirm'}
          subTitle="You will keep the existing friends of this group, but new members of this group won’t be connected with you."
          onClose={() => setModalType('')}
          title="Leave group?"
          onSubmit={onLeave}
        />
      </SafeAreaView>
    </>
  );
};
