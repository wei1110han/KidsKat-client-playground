import { Container, Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { FamilySelect } from '@/components/selects';
import { PrimaryButton } from '@/components/buttons';
import { useData } from './useData';
import { FlatList, TouchableOpacity, useWindowDimensions } from 'react-native';
import SaveIcon from '@/assets/icons/check-mark.svg';
import LeftIcon from '@/assets/icons/left-down-arrow.svg';
import ExcitedFaceIcon from '@/assets/icons/toast/excited-face.svg';
import { getStyles } from './styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { Child } from '@/bus/child';
import { getNewArr, share } from '@/helpers';
import { Tags } from '@/components/Tags';
import { ChildOptionCard } from '@/components/cards';
import { MultipleEmailsAreaModal } from '@/components/modals';
import { View } from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  onGlobalClose?: () => void;

  value: Child.Item[];
  onChange: (children: Child.Item[]) => void;
  onEmailsChange: (emails: string) => void;
  emailsString: string;
  title: string;
  single?: boolean;

  withTags?: boolean;
  isCalendar?: boolean;
}

export const PickFriendsModal = ({
  onClose,
  visible,
  onChange,
  onEmailsChange,
  emailsString,
  value,
  title,
  single,
  withTags,
  onGlobalClose = () => {},
  isCalendar,
}: Props) => {
  const [children, setChildren] = useState<Child.Item[]>([]);
  const {
    items,
    setSelectedTag,
    selectedTag,
    tags,
    savedEmails,
    setSavedEmails,
  } = useData();
  const [viewEmailsModal, setViewEmailsModal] = useState<boolean>(false);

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

  return (
    <ActionSheetLayout visible={visible} onClose={onClose} title={title}>
      {withTags && !!tags?.length && (
        <Tags onSelectTag={setSelectedTag} selected={selectedTag} tags={tags} />
      )}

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
                onPress={() => setViewEmailsModal(true)}>
                <Typography
                  type="footnote"
                  style={[
                    styles.emailAddButtonText,
                    styles.emailAddButtonTextWeight,
                  ]}>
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
                  Save emails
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

      {!single && !!items.length && (
        <Container gap="small" style={styles.footer}>
          <PrimaryButton
            rightIcon={props => <SaveIcon {...props} height={15} width={15} />}
            onPress={onSubmit}>
            Save
          </PrimaryButton>
        </Container>
      )}

      {!single && !!items.length && (
        <View style={styles.emailAddBlock}>
          <TouchableOpacity
            onPress={() => setViewEmailsModal(true)}
            activeOpacity={0.6}>
            <Typography type="footnote" style={styles.emailAddButtonText}>
              + guest with email
            </Typography>
          </TouchableOpacity>
        </View>
      )}

      <MultipleEmailsAreaModal
        visible={viewEmailsModal}
        onClose={() => setViewEmailsModal(false)}
        onChange={setSavedEmails}
        value={savedEmails}
      />
    </ActionSheetLayout>
  );
};
