import { useData } from './useData';
import {
  ActionSheetLayout,
  ChildCard,
  ConfirmModal,
  Container,
  ExtendedScrollView,
  Input,
  PickFriendsModal,
  PrimaryButton,
  SecondaryButton,
  TertiaryButton,
  Typography,
} from '@/components';
import {
  KeyboardAvoidingView,
  ScrollView,
  useWindowDimensions,
  View,
} from 'react-native';
import { Controller } from 'react-hook-form';
import { styles } from './styles';

import PlusIcon from '@/assets/icons/small-plus.svg';
import TrashIcon from '@/assets/icons/trash.svg';

import { useMemo, useState } from 'react';
import { groupKidsByFamily } from '@/helpers';
import { BEHAVIOR } from '@/constants';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useKeyboardContext } from '@/hooks';

interface Props {
  id: number | null;

  visible: boolean;
  onClose: () => void;
}

type ModalTypes = 'friends' | 'confirm';

export const TagForm = ({ id, onClose, visible }: Props) => {
  const [modalType, setModalType] = useState<ModalTypes | ''>('');

  const { height } = useWindowDimensions();
  const { top, bottom } = useSafeAreaInsets();
  const { height: keyboardHeight, isOpened: isKeyboardOpened } =
    useKeyboardContext();

  const maxHeight = useMemo(
    () => height - top - bottom - (isKeyboardOpened ? keyboardHeight : 0) - 164,
    [isKeyboardOpened, keyboardHeight, bottom, top, height],
  );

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
      title={''}>
      <ExtendedScrollView
        style={{
          maxHeight,
        }}>
        <Container gap="small">
          <Controller
            name="title"
            control={control}
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <Input
                onChangeText={onChange}
                value={value}
                error={error?.message}
                placeholder="Tag name"
                maxChars={20}
              />
            )}
          />

          <View style={styles.children}>
            <Controller
              control={control}
              name="kids"
              render={({ field: { value, onChange } }) => (
                <>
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
                    onGlobalClose={onClose}
                  />
                </>
              )}
            />
          </View>
        </Container>
      </ExtendedScrollView>
      <Container gap="small">
        <View style={styles.footer}>
          <Controller
            control={control}
            name="kids"
            render={({ fieldState: { error } }) =>
              !!error?.message ? (
                <Typography style={styles.error} type="footnote" color="error">
                  {error.message}
                </Typography>
              ) : (
                <></>
              )
            }
          />
          <View style={styles.buttons}>
            <SecondaryButton
              wrapperStyle={styles.button}
              rightIcon={PlusIcon}
              onPress={() => setModalType('friends')}>
              Tag friends
            </SecondaryButton>

            <PrimaryButton
              disabled={!isDirty || !isValid}
              wrapperStyle={styles.button}
              onPress={onSubmit}>
              {id ? 'Save' : 'Create'}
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
        title="Delete tag?"
        onSubmit={onRemove}
      />
    </ActionSheetLayout>
  );
};
