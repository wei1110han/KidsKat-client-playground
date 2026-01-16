import { useCallback, useEffect, useMemo, useState } from 'react';
import { View, FlatList, ScrollView, useWindowDimensions } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Container, TabBar, Typography } from '@/components/base';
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
import { useData } from './useData';
import { getStyles } from './styles';
import { EmptyFriends } from './components';
import { TabView } from 'react-native-tab-view';
import { RNTabViewProps } from '@/types';
import { ROUTES } from './constants';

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
    onUnFocus,
    setSelectedItem,
    setSavedEmails,
  } = useData();

  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();

  const styles = getStyles({ ...insets, height, title });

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
    () => !!withTags && !!tags?.length,
    [withTags, tags?.length],
  );

  const isViewGroups = useMemo(
    () => !!withGroups,
    [withGroups, groups?.length],
  );

  const isGroupsSelected = useMemo(
    () => selectedItem?.type === 'group',
    [selectedItem?.type],
  );

  const isTagsSelected = useMemo(
    () => selectedItem?.type === 'tag',
    [selectedItem?.type],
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

  const [activeIndex, setActiveIndex] = useState(0);

  const renderFriendsTab = useCallback(
    () => (
      <>
        {(isViewTags || isViewGroups) && (
          <View style={styles.itemsContent}>
            {isViewGroups && (
              <Groups
                isShownAllBtn={hasFriends}
                selected={selectedItem}
                groups={groups}
                onSelectGroup={group =>
                  setSelectedItem(
                    group ? { id: group.id, type: 'group' } : null,
                  )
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
                addGuest={() => setActiveIndex(1)}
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
      </>
    ),
    [
      isViewTags,
      isViewGroups,
      hasFriends,
      selectedItem,
      groups,
      tags,
      focusRef,
      onUnFocus,
      items,
      isGroupsSelected,
      savedEmails,
      setActiveIndex,
      onSubmit,
      children,
      single,
      onSingleSubmit,
      setChildren,
      ownerId,
      styles,
      getNewArr,
    ],
  );

  const renderEmailsTab = useCallback(
    () => (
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
    ),
    [savedEmails, items, renderSaveButton, setSavedEmails, styles],
  );

  const renderScene: RNTabViewProps['renderScene'] = useCallback(
    ({ route }) =>
      route.key === 'friends' ? renderFriendsTab() : renderEmailsTab(),
    [renderFriendsTab, renderEmailsTab],
  );

  return (
    <ActionSheetLayout
      visible={visible}
      onClose={handleClose}
      title={title}
      contentStyle={styles.modalContent}>
      <TabView
        swipeEnabled={false}
        navigationState={{ index: activeIndex, routes: ROUTES }}
        renderTabBar={props => <TabBar {...props} style={styles.tabBar} />}
        renderScene={renderScene}
        onIndexChange={setActiveIndex}
        initialLayout={{ width }}
      />
      {!single && !!items?.length && renderSaveButton}
      {!items?.length && isGroupsSelected && renderSaveButton}
    </ActionSheetLayout>
  );
};
