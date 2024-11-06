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
import LeftIcon from '@/assets/icons/left-down-arrow.svg';
import ExcitedFaceIcon from '@/assets/icons/toast/excited-face.svg';
import { Child } from '@/bus/child';
import { getNewArr } from '@/helpers';
import { Tags } from '@/components/Tags';
import { ChildOptionCard } from '@/components/cards';
import { Input } from '@/components/inputs';
import { useData } from './useData';
import { getStyles } from './styles';

enum ContentViewMode {
  FRIENDS_MODE = 'FRIENDS_MODE',
  EMAILS_MODE = 'EMAILS_MODE',
}

interface Props {
  visible: boolean;
  onClose: () => void;
  value: Child.Item[];
  onChange: (children: Child.Item[]) => void;
  onEmailsChange: (emails: string) => void;
  emailsString: string;
  single?: boolean;
  withTags?: boolean;
}

export const PickFriendsModal = ({
  onClose,
  visible,
  onChange,
  onEmailsChange,
  emailsString,
  value,
  single,
  withTags,
}: Props) => {
  const [children, setChildren] = useState<Child.Item[]>([]);
  const [contentViewMode, setContentViewMode] = useState<ContentViewMode>(
    ContentViewMode.FRIENDS_MODE,
  );
  const {
    items,
    setSelectedTag,
    selectedTag,
    tags,
    savedEmails,
    setSavedEmails,
  } = useData();

  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  const styles = getStyles({ ...insets, height });

  useEffect(() => {
    if (visible) {
      setChildren(value);
      setSavedEmails(emailsString);
    }
  }, [visible, emailsString]);

  const onSubmit = () => {
    onChange(children);
    onEmailsChange(savedEmails);
    onClose();
  };

  const onSingleSubmit = (child: Child.Item) => {
    onChange([child]);
  };

  const getActiveStyle = useCallback(
    (mode: ContentViewMode) =>
      contentViewMode !== mode ? styles.textDisabled : {},
    [contentViewMode],
  );

  const onSwitchMode = useCallback(
    (mode: ContentViewMode) => {
      if (contentViewMode !== mode) {
        setContentViewMode(mode);
      }
    },
    [contentViewMode],
  );

  const isViewTags = useMemo(
    () =>
      !!withTags &&
      !!tags?.length &&
      contentViewMode === ContentViewMode.FRIENDS_MODE,
    [withTags, tags?.length, contentViewMode],
  );

  const renderSwitchTitle = useMemo(
    () => (
      <View style={styles.switchButtonsBlock}>
        <Pressable onPress={() => onSwitchMode(ContentViewMode.FRIENDS_MODE)}>
          <Typography
            type="headlineLight"
            style={getActiveStyle(ContentViewMode.FRIENDS_MODE)}>
            Friend
          </Typography>
        </Pressable>
        <Pressable onPress={() => onSwitchMode(ContentViewMode.EMAILS_MODE)}>
          <Typography
            type="headlineLight"
            style={getActiveStyle(ContentViewMode.EMAILS_MODE)}>
            Email
          </Typography>
        </Pressable>
      </View>
    ),
    [getActiveStyle],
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
      onClose={onClose}
      title={renderSwitchTitle}>
      {isViewTags && (
        <Tags onSelectTag={setSelectedTag} selected={selectedTag} tags={tags} />
      )}

      {contentViewMode === ContentViewMode.FRIENDS_MODE ? (
        <FlatList
          style={[
            styles.list,
            !!tags.length && {
              marginTop: 16,
            },
          ]}
          ListEmptyComponent={
            <View style={styles.textTitleBlock}>
              <ExcitedFaceIcon />
              <Typography
                style={styles.textTitle}
                type="footnote"
                color="secondary">
                {'No friends yet.\n'} No worries, you can:
              </Typography>
              <LeftIcon />
              <Container gap="small" style={styles.emptyButtons}>
                <PrimaryButton
                  wrapperStyle={[
                    styles.button,
                    !savedEmails && styles.buttonPadding,
                  ]}
                  onPress={() =>
                    setContentViewMode(ContentViewMode.EMAILS_MODE)
                  }>
                  <Typography type="caption" style={styles.emailAddButtonText}>
                    + guest with email
                  </Typography>
                </PrimaryButton>
                {savedEmails && (
                  <PrimaryButton
                    wrapperStyle={styles.button}
                    onPress={onSubmit}
                    rightIcon={props => (
                      <SaveIcon {...props} height={15} width={15} />
                    )}>
                    <Typography type="caption">Save emails</Typography>
                  </PrimaryButton>
                )}
              </Container>
            </View>
          }
          data={items as any[]}
          contentContainerStyle={styles.listContainer}
          keyExtractor={({ id }) => `${id}`}
          renderItem={({ item }) =>
            selectedTag ? (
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
    </ActionSheetLayout>
  );
};
