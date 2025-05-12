import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  View,
  FlatList,
  Pressable,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Container, Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { FamilySelect } from '@/components/selects';
import { PrimaryButton } from '@/components/buttons';
import SaveIcon from '@/assets/icons/check-mark.svg';
import ExcitedFaceIcon from '@/assets/icons/toast/excited-face.svg';
import { Child } from '@/bus/child';
import { getNewArr } from '@/helpers';
import { Tags } from '@/components/Tags';
import { Groups } from '@/components/Groups';
import { ChildOptionCard } from '@/components/cards';
import { Input } from '@/components/inputs';
import { useData, ContentViewMode } from './useData';
import { getStyles } from './styles';
import { EmptyFriends } from './components';

interface Props {
  visible: boolean;
  onClose: () => void;
  value: Child.Item[];
  onChange: (children: Child.Item[]) => void;
  onEmailsChange?: (emails: string) => void;
  emailsString?: string;
  title?: string;
  single?: boolean;
  withTags?: boolean;
  withGroups?: boolean;
}

export const PickFriendsModal = ({
  title,
  onClose,
  visible,
  onChange,
  onEmailsChange,
  emailsString,
  value,
  single,
  withTags,
  withGroups,
}: Props) => {
  const [children, setChildren] = useState<Child.Item[]>([]);

  const {
    tags,
    items,
    groups,
    ownerId,
    hasFriends,
    focusRef,
    selectedItem,
    savedEmails,
    contentViewMode,
    onUnFocus,
    onSwitchMode,
    setSelectedItem,
    setSavedEmails,
    getTypeAndColor,
  } = useData();

  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  const styles = getStyles({ ...insets, height });

  useEffect(() => {
    if (visible) {
      setChildren(value);
      setSavedEmails(emailsString || '');
    }
  }, [visible, emailsString]);

  const handleClose = useCallback(() => {
    setSelectedItem(null);
    onClose();
  }, [setSelectedItem, onClose]);

  const onSubmit = useCallback(() => {
    onChange(children);
    onEmailsChange && onEmailsChange(savedEmails);
    handleClose();
  }, [onChange, onEmailsChange, handleClose, children, savedEmails]);

  const onSingleSubmit = (child: Child.Item) => {
    onChange([child]);
  };

  const isViewTags = useMemo(
    () =>
      !!withTags &&
      !!tags?.length &&
      contentViewMode === ContentViewMode.FRIENDS_MODE,
    [withTags, tags?.length, contentViewMode],
  );

  const isViewGroups = useMemo(
    () => !!withGroups && contentViewMode === ContentViewMode.FRIENDS_MODE,
    [withGroups, groups?.length, contentViewMode],
  );

  const isFriendMode = useMemo(
    () => contentViewMode === ContentViewMode.FRIENDS_MODE,
    [contentViewMode],
  );

  const isGroupsSelected = useMemo(
    () => selectedItem?.type === 'group',
    [selectedItem?.type],
  );

  const isTagsSelected = useMemo(
    () => selectedItem?.type === 'tag',
    [selectedItem?.type],
  );

  const renderSwitchTitle = useMemo(
    () => (
      <View style={styles.switchButtonsBlock}>
        <Pressable onPress={() => onSwitchMode(ContentViewMode.FRIENDS_MODE)}>
          <Typography {...getTypeAndColor(ContentViewMode.FRIENDS_MODE)}>
            Friend
          </Typography>
        </Pressable>
        <Pressable onPress={() => onSwitchMode(ContentViewMode.EMAILS_MODE)}>
          <Typography {...getTypeAndColor(ContentViewMode.EMAILS_MODE)}>
            Email
          </Typography>
        </Pressable>
      </View>
    ),
    [getTypeAndColor, onSwitchMode],
  );

  const renderSaveButton = useMemo(
    () => (
      <Container gap="small" style={styles.footer}>
        <PrimaryButton
          rightIcon={props => <SaveIcon {...props} height={15} width={15} />}
          onPress={onSubmit}>
          Save
        </PrimaryButton>
      </Container>
    ),
    [onSubmit],
  );

  return (
    <ActionSheetLayout
      visible={visible}
      onClose={handleClose}
      title={title ?? renderSwitchTitle}
      contentStyle={isFriendMode && styles.modalContent}>
      {(isViewTags || isViewGroups) && (
        <View style={styles.itemsContent}>
          {isViewGroups && (
            <Groups
              isShownAllBtn={hasFriends}
              selected={selectedItem}
              groups={groups}
              onSelectGroup={group =>
                setSelectedItem(group ? { id: group.id, type: 'group' } : null)
              }
              onFocus={focus => (focusRef.current = focus)}
              containerStyle={{ marginVertical: 8 }}
              size="small"
            />
          )}

          {hasFriends && isViewTags ? (
            <Tags
              onSelectTag={tag =>
                setSelectedItem(tag ? { id: tag.id, type: 'tag' } : null)
              }
              onUnFocus={onUnFocus}
              selected={selectedItem}
              containerStyle={{ marginVertical: 8 }}
              tags={tags}
            />
          ) : null}
        </View>
      )}

      {contentViewMode === ContentViewMode.FRIENDS_MODE ? (
        <FlatList
          style={styles.list}
          ListEmptyComponent={
            isGroupsSelected ? (
              <View style={styles.emptyGroupContainer}>
                <ExcitedFaceIcon />
                <Typography
                  style={styles.emptyGroupText}
                  type="hintMedium"
                  color="secondary">
                  No friends yet in this group.
                </Typography>
              </View>
            ) : (
              <EmptyFriends
                isSavedEmails={!!savedEmails}
                onSwitchMode={() => onSwitchMode(ContentViewMode.EMAILS_MODE)}
                onSubmit={onSubmit}
              />
            )
          }
          data={items as any[]}
          contentContainerStyle={styles.listContainer}
          keyExtractor={({ id }) => `${id}`}
          renderItem={({ item }) =>
            isTagsSelected ? (
              <View style={styles.containerRemover}>
                <ChildOptionCard
                  isSelected={children.some(({ id }) => id === item.id)}
                  onPress={() =>
                    single
                      ? onSingleSubmit(item as unknown as Child.Item)
                      : setChildren(
                          getNewArr({
                            entities: children,
                            entity: item as unknown as Child.Item,
                            key: 'id',
                          }),
                        )
                  }
                  child={item as unknown as Child.Item}
                />
              </View>
            ) : (
              <FamilySelect
                selected={children}
                onPress={child =>
                  single
                    ? onSingleSubmit(child)
                    : setChildren(
                        getNewArr({
                          entities: children,
                          entity: child,
                          key: 'id',
                        }),
                      )
                }
                family={item}
                ownerId={ownerId}
              />
            )
          }
        />
      ) : (
        <ScrollView>
          <Container gap="small">
            <View style={styles.textArea}>
              <View style={styles.textContent}>
                <Input
                  multiline
                  maxChars={1000}
                  style={styles.inputText}
                  containerStyle={styles.inputContainer}
                  autoCapitalize="none"
                  placeholder={
                    'one@email.com; two@email.com; ...\n(Please separate emails with comma\nor semicolon)'
                  }
                  value={savedEmails}
                  onChangeText={setSavedEmails}
                />
              </View>
            </View>
          </Container>
          {!items?.length && renderSaveButton}
        </ScrollView>
      )}

      {!single && !!items?.length && renderSaveButton}
      {!items?.length && isGroupsSelected && renderSaveButton}
    </ActionSheetLayout>
  );
};
