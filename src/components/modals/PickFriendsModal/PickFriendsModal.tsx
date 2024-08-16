import { Container, Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { FamilySelect } from '@/components/selects';
import { PrimaryButton, SecondaryButton } from '@/components/buttons';
import { useData } from './useData';
import { FlatList, Share, useWindowDimensions } from 'react-native';

import SaveIcon from '@/assets/icons/check-mark.svg';
import SearchIcon from '@/assets/icons/search.svg';
import MessageIcon from '@/assets/icons/message.svg';

import { getStyles } from './styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { Child } from '@/bus/child';
import { getNewArr } from '@/helpers';
import { Tags } from '@/components/Tags';
import { ChildOptionCard } from '@/components/cards';
import { View } from 'react-native';
import { navigate } from '@/navigation';
import { Routes } from '@/navigation/helpers/Routes';

interface Props {
  visible: boolean;
  onClose: () => void;
  onGlobalClose?: () => void;

  value: Child.Item[];
  onChange: (children: Child.Item[]) => void;

  title: string;
  single?: boolean;

  withTags?: boolean;
  isCalendar?: boolean;
}

export const PickFriendsModal = ({
  onClose,
  visible,
  onChange,
  value,
  title,
  single,
  withTags,
  onGlobalClose = () => {},
  isCalendar,
}: Props) => {
  const [children, setChildren] = useState<Child.Item[]>([]);
  const { items, isLoading, childItems, setSelectedTag, selectedTag, tags } =
    useData();

  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  const styles = getStyles({ ...insets, height });

  useEffect(() => {
    if (visible) {
      setChildren(value);
    }
  }, [visible]);

  const onSubmit = () => {
    onChange(children);
    onClose();
  };

  const onSingleSubmit = (child: Child.Item) => {
    onChange([child]);
    // onClose();
  };

  const onShare = () => {
    Share.share({
      message:
        'Hi, I found this app called KidsKat to plan playdates! It works really well! Do you want to give it a try? You can connect with me using my phone number.',
      url: 'https://www.kidskat.net/',
    });
  };

  const data = selectedTag ? childItems : items;

  return (
    <ActionSheetLayout
      isLoading={isLoading}
      visible={visible}
      onClose={onClose}
      title={title}>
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
          <View>
            <Typography
              style={styles.textCenter}
              type="footnote"
              color="secondary">
              No friends yet.{'\n'}
              {isCalendar &&
                'You can also add guests directly using their\nemails!'}
            </Typography>

            <View style={styles.emptyButtons}>
              <PrimaryButton
                rightIcon={SearchIcon}
                onPress={() => {
                  navigate(Routes.AUTH_FRIEND_LIST);
                  onGlobalClose();
                  onClose();
                }}>
                Search friend
              </PrimaryButton>

              <SecondaryButton onPress={onShare} rightIcon={MessageIcon}>
                Invite friend to KidsKat
              </SecondaryButton>
            </View>
          </View>
        }
        data={data}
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

      {!single && !!data.length && (
        <Container gap="small" style={styles.footer}>
          <PrimaryButton
            rightIcon={props => <SaveIcon {...props} height={15} width={15} />}
            onPress={onSubmit}>
            Save
          </PrimaryButton>
        </Container>
      )}
    </ActionSheetLayout>
  );
};
