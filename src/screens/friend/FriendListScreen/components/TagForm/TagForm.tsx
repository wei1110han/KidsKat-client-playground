import { Tag } from '@/bus/tag';
import { useData } from './useData';
import {
  ActionSheetLayout,
  ChildCard,
  Container,
  Input,
  PrimaryButton,
  SecondaryButton,
  TertiaryButton,
  Typography,
} from '@/components';
import { ScrollView, View } from 'react-native';
import { Controller } from 'react-hook-form';
import { styles } from './styles';

import PlusIcon from '@/assets/icons/small-plus.svg';
import TrashIcon from '@/assets/icons/trash.svg';

import { FriendListModal } from './components';
import { Child } from '@/bus/child';

interface Props {
  tag: Tag.Item | null;

  visible: boolean;
  onClose: () => void;
}

export const TagForm = ({ tag, onClose, visible }: Props) => {
  const {
    control,
    isOpenedFriendsModal,
    onRemove,
    onSubmit,
    setIsOpenedFriendsModal,
    isDirty,
    isValid,
  } = useData({ tag, onClose, visible });

  return (
    <>
      <ActionSheetLayout visible={visible} onClose={onClose} title="Create tag">
        <ScrollView>
          <Container gap="small">
            <Controller
              name="name"
              control={control}
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Input
                  onChangeText={onChange}
                  value={value}
                  error={error?.message}
                  placeholder="Example: Playground"
                />
              )}
            />

            <View style={styles.children}>
              <Controller
                control={control}
                name="kids"
                render={({ field: { value, onChange } }) => (
                  <>
                    {!!value.length && (
                      <Typography type="subHeadline">
                        Friends with this tag
                      </Typography>
                    )}
                    <View style={!!value.length && styles.childrenList}>
                      {value.map(child => (
                        <ChildCard
                          key={child.id}
                          child={child}
                          onPressEdit={() => {}}
                        />
                      ))}
                    </View>

                    <FriendListModal
                      value={value}
                      onChange={onChange}
                      onClose={() => setIsOpenedFriendsModal(false)}
                      visible={isOpenedFriendsModal}
                    />
                    {!value.length && (
                      <SecondaryButton
                        rightIcon={PlusIcon}
                        onPress={() => setIsOpenedFriendsModal(true)}>
                        Tag friend
                      </SecondaryButton>
                    )}
                  </>
                )}
              />
            </View>
          </Container>
        </ScrollView>
        <Container gap="small">
          <View style={styles.footer}>
            <View style={styles.buttons}>
              <Controller
                control={control}
                name="kids"
                render={({ field: { value } }) => (
                  <>
                    {!!value.length && (
                      <SecondaryButton
                        wrapperStyle={styles.button}
                        rightIcon={PlusIcon}
                        onPress={() => setIsOpenedFriendsModal(true)}>
                        Tag friend
                      </SecondaryButton>
                    )}
                  </>
                )}
              />
              <PrimaryButton
                disabled={!isDirty || !isValid}
                wrapperStyle={styles.button}
                onPress={onSubmit}>
                Save
              </PrimaryButton>
            </View>

            {!!tag && (
              <TertiaryButton rightIcon={TrashIcon} onPress={onRemove}>
                Delete tag
              </TertiaryButton>
            )}
          </View>
        </Container>
      </ActionSheetLayout>
    </>
  );
};
