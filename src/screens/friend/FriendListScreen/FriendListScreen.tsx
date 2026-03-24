import { FlatList, View, useWindowDimensions } from 'react-native';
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
  PrimaryButton,
  ShareGroupCard,
  Tags,
  Typography,
} from '@/components';
import { SuccessModal } from '@/components/modals/GroupFormModal/components';
import { Group } from '@/bus/group';

import { SvgProps } from 'react-native-svg';
import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import SearchIcon from '@/assets/icons/search.svg';
import { Avatars } from '@/assets/icons/avatars';
import PlusBoldIcon from '@/assets/icons/plus-bold.svg';

import { FriendScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation/helpers/Routes';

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
  const [successGroup, setSuccessGroup] = useState<Group.Item | null>(null);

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
    fullItems,
    isMine,
    onLeave,
    hasContent,
    ownerId,
  } = useData({ route });

  const { height } = useWindowDimensions();
  const styles = getStyles(height);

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

  const handleNavigateToFriendSearch = useActionMiddleware(() =>
    navigation.navigate(Routes.AUTH_FRIEND_LIST),
  );

  const DefaultIcon = Avatars.KID[0];

  const leftIcon = (props: SvgProps) => (
    <PlusBoldIcon
      width={16}
      height={16}
      {...props}
      style={[props.style, styles.iconIndent]}
    />
  );

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton padding={0} onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }
          rightIcon={
            <View style={styles.icons}>
              <IconButton padding={0} onPress={handleNavigateToFriendSearch}>
                <SearchIcon color={palette.text.default} />
              </IconButton>
            </View>
          }>
          Friends
        </Header>
      </Container>

      {(hasFriends || !!groups?.length) && (
        <View style={hasContent ? styles.hasContent : styles.hasNoContent}>
          <Groups
            isEditable
            isMine={isMine}
            isShownAllBtn={hasFriends}
            selected={selectedItem}
            groups={groups}
            containerStyle={styles.itemContent}
            onFocus={(focus) => (focusRef.current = focus)}
            onPreselect={(preselect) => (preselectRef.current = preselect)}
            onPressAddGroup={() =>
              setGroupModalState({ visible: true, id: null })
            }
            onSelectGroup={(group) =>
              setSelectedItem(group ? { id: group.id, type: 'group' } : null)
            }
          />

          {!!groups?.length && <View style={styles.itemOffset} />}

          {!!fullItems.length && (
            <Tags
              isEditable
              hasFriends={!!fullItems.length}
              selected={selectedItem}
              containerStyle={styles.itemContent}
              tags={tags}
              onPressAddTag={() => setModalState({ visible: true, id: null })}
              onSelectTag={(tag) =>
                setSelectedItem(tag ? { id: tag.id, type: 'tag' } : null)
              }
              onUnFocus={() => handleOnFocus(null)}
            />
          )}

          <EditButtonsBlock
            isMine={isMine}
            selectedItem={selectedItem?.type}
            onTapOnTag={handleTapOnTag}
            onTapOnGroup={handleTapOnGroup}
            onTapOnLeaveGroup={() => setModalType('confirm')}
          />

          {selectedGroup && <ShareGroupCard groupToShare={selectedGroup} />}
        </View>
      )}

      <FlatList
        contentContainerStyle={styles.listContainer}
        style={styles.list}
        data={items}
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
          isLoading || hasContent ? null : (
            <View style={styles.empty}>
              <Typography
                type="bodySmall"
                color="secondary"
                style={styles.title}>
                No friends yet
              </Typography>

              <View style={styles.emptyButtons}>
                <DefaultIcon
                  style={styles.icon}
                  color={palette.colors.yellow}
                />

                <View style={styles.tip}>
                  <Typography type="poorStoryRegular">
                    Tip: Connect with friends using their phone numbers or a
                    group code.
                  </Typography>
                </View>

                <PrimaryButton
                  rightIcon={SearchIcon}
                  onPress={handleNavigateToFriendSearch}
                />
              </View>

              <View style={styles.emptyButtons}>
                <View style={styles.tip}>
                  <Typography type="poorStoryRegular">
                    Tip: You can also create a new group and invite your friends
                    to join.
                  </Typography>
                </View>

                <PrimaryButton
                  onPress={() =>
                    setGroupModalState({ visible: true, id: null })
                  }
                  leftIcon={leftIcon}>
                  Group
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
        onSuccess={(group) => setSuccessGroup(group)}
      />

      {!!successGroup && (
        <SuccessModal
          visible={!!successGroup}
          createdGroup={successGroup}
          onClose={() => {
            handleOnPreselect(successGroup.code);
            setSuccessGroup(null);
          }}
        />
      )}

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
        isLastInStack={false}
      />
    </SafeAreaView>
  );
};
