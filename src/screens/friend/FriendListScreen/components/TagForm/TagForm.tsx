import { useData } from './useData';
import {
  ActionSheetLayout,
  ChildCard,
  ConfirmModal,
  Container,
  Input,
  PickFriendsModal,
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

import { useState } from 'react';
import { groupKidsByFamily } from '@/helpers';

interface Props {
  id: number | null;

  visible: boolean;
  onClose: () => void;
}

type ModalTypes = 'friends' | 'confirm';

export const TagForm = ({ id, onClose, visible }: Props) => {
  const [modalType, setModalType] = useState<ModalTypes | ''>('');

  const {
    control,

    onRemove,
    onSubmit,
    isDirty,
    isValid,
    isLoading,
  } = useData({ id, onClose, visible });

  return (
    <ActionSheetLayout
      isLoading={isLoading}
      visible={visible}
      onClose={onClose}
      title={id ? 'Edit tag' : 'Create tag'}>
      <ScrollView>
        <Container gap="small">
          <Controller
            name="title"
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <Input
                onChangeText={onChange}
                value={value}
                error={error?.message}
                placeholder="Example: Playground"
                maxChars={20}
              />
            )}
          />

          <View style={styles.children}>
            <Controller
              control={control}
              name="kids"
              render={({
                field: { value, onChange },
                fieldState: { error },
              }) => (
                <>
                  {/* {!!value.length && (
                    <Typography type="subHeadline">
                      Friends with this tag
                    </Typography>
                  )} */}
                  <View style={!!value.length && styles.childrenList}>
                    {groupKidsByFamily(value).map(child => (
                      <ChildCard
                        key={child.id}
                        child={child}
                        onPressClose={() =>
                          onChange(value.filter(({ id }) => id !== child.id))
                        }
                      />
                    ))}
                  </View>

                  <PickFriendsModal
                    title="Tag friends"
                    value={value}
                    onChange={onChange}
                    onClose={() => setModalType('')}
                    visible={modalType === 'friends'}
                    withTags
                  />

                  {!value.length && (
                    <SecondaryButton
                      rightIcon={PlusIcon}
                      onPress={() => setModalType('friends')}>
                      Tag friend
                    </SecondaryButton>
                  )}
                  {!!error?.message && (
                    <Typography
                      style={styles.error}
                      type="footnote"
                      color="error">
                      {error.message}
                    </Typography>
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
                      onPress={() => setModalType('friends')}>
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

          {!!id && (
            <TertiaryButton
              rightIcon={TrashIcon}
              onPress={() => setModalType('confirm')}>
              Delete tag
            </TertiaryButton>
          )}
        </View>
      </Container>
      <ConfirmModal
        visible={modalType === 'confirm'}
        onClose={() => setModalType('')}
        title="Want to delete tag?"
        onSubmit={onRemove}
      />
    </ActionSheetLayout>
  );
};
