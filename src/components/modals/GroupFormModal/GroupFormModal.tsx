import { useState } from 'react';
import { View } from 'react-native';
import { Controller } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { groupSelectors } from '@/bus/group';
import { formatCode } from '@/helpers/formatCode';
import { ActionSheetLayout } from '@/components/layouts';
import { Container, Typography } from '@/components/base';
import { PrimaryButton, TertiaryButton } from '@/components/buttons';
import { Input } from '@/components/inputs';
import { ConfirmModal } from '@/components/modals/ConfirmModal';
import { FamilyGroupCard } from '@/screens/friend/FriendListScreen/components';
import { useModalState } from '@/hooks';

import InfoIcon from '@/assets/icons/info.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import TrashIcon from '@/assets/icons/trash.svg';

import { HintModal, SuccessModal } from './components';
import { styles } from './styles';
import { useData } from './useData';

interface Props {
  visible: boolean;
  onClose: () => void;
  id?: number | null;
  onFocus?: (code: number | null) => void;
  onPreselect?: (code: number | null) => void;
}

const MAX_NUM_LENGTH = 4;

type ModalTypes = 'confirm' | 'confirmFamilyDelete';

export const GroupFormModal = ({
  id,
  visible,
  onClose,
  onFocus,
  onPreselect,
  ...rest
}: Props) => {
  const [modalType, setModalType] = useState<ModalTypes | ''>('');

  const [isOpenedHints, setIsOpenedHints] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });

  const groups = useSelector(groupSelectors.getItems);
  const selectedGroup = groups.find((group) => group.id === id);

  const {
    control,
    isValid,
    onSubmit,
    isDirty,
    isLoading,
    onRemove,
    successData,
    groupFamilies,
    isOpenedSuccess,
    removalFamilyAction,
    handleClose,
    handleRemoveFamily,
    onConfirmRemoveFamily,
  } = useData({
    id,
    visible,
    onClose,
    onFocus,
    onPreselect,
  });

  const handleChangeText = (text: string, predicate: (text: string) => void) =>
    predicate(text.replace(/[^0-9]/g, ''));

  return (
    <ActionSheetLayout
      isLoading={isLoading}
      visible={visible}
      onClose={onClose}
      {...rest}
      isLastInStack={!isOpenedHints}
      title={`${id ? 'Edit' : 'Create'} group`}>
      <Container gap="small" style={styles.content}>
        {!!id && (
          <View style={styles.code}>
            <Typography color="default" type="bodySmall">
              Group code:
              <Typography color="pink" type="bodySmall">
                {''} {formatCode(Number(selectedGroup?.code)) || ''}
              </Typography>
            </Typography>
          </View>
        )}

        <View>
          <Controller
            name="name"
            control={control}
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <Input
                value={value}
                error={error?.message}
                placeholder={`Group name${id ? '*' : ''}`}
                onChangeText={onChange}
                maxChars={30}
              />
            )}
          />

          {!!id && (
            <Controller
              name="passcode"
              control={control}
              render={({
                field: { value, onChange },
                fieldState: { error },
              }) => (
                <Input
                  value={String(value)}
                  error={error?.message}
                  placeholder={'Pass code*'}
                  onChangeText={(text) => handleChangeText(text, onChange)}
                  keyboardType="numeric"
                  maxChars={MAX_NUM_LENGTH}
                />
              )}
            />
          )}

          {!!id && (
            <View style={styles.children}>
              <Controller
                control={control}
                name="deletedFamiliesIds"
                render={({ field: { value, onChange } }) => (
                  <View style={styles.childrenList}>
                    {groupFamilies.map((family) => (
                      <FamilyGroupCard
                        key={family.id}
                        family={family}
                        onPressClose={() => {
                          removalFamilyAction.current = () =>
                            handleRemoveFamily(value, family.id, onChange);
                          setModalType('confirmFamilyDelete');
                        }}
                      />
                    ))}
                  </View>
                )}
              />
            </View>
          )}
        </View>

        <PrimaryButton
          rightIcon={(props) => (
            <CheckMarkIcon {...props} height={15} width={15} />
          )}
          disabled={!isValid || !isDirty}
          onPress={onSubmit}>
          {id ? 'Save' : 'Create'}
        </PrimaryButton>

        {!!id && (
          <TertiaryButton
            rightIcon={TrashIcon}
            onPress={() => setModalType('confirm')}>
            Delete group
          </TertiaryButton>
        )}

        {!id && (
          <TertiaryButton
            onPress={() => setIsOpenedHints(true)}
            rightIcon={(props) => (
              <InfoIcon {...props} width={20} height={20} />
            )}>
            When to use a group?
          </TertiaryButton>
        )}
      </Container>

      <HintModal
        visible={isOpenedHints}
        onClose={() => setIsOpenedHints(false)}
      />

      <ConfirmModal
        visible={modalType === 'confirm'}
        onClose={() => setModalType('')}
        title="Delete group?"
        subTitle="This will not remove the existing connections between group members."
        onSubmit={onRemove}
        isLastInStack={false}
      />

      <ConfirmModal
        visible={modalType === 'confirmFamilyDelete'}
        onClose={() => {
          removalFamilyAction.current = null;
          setModalType('');
        }}
        title="Remove a member?"
        subTitle="This won’t remove their connections with other group members. If needed, you can unfriend them from friend profile page."
        onSubmit={onConfirmRemoveFamily}
      />

      {!!successData && (
        <SuccessModal
          visible={isOpenedSuccess}
          onClose={handleClose}
          createdGroup={successData}
        />
      )}
    </ActionSheetLayout>
  );
};
