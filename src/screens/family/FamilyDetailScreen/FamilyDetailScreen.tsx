import {
  ConfirmModal,
  Container,
  FamilyDetail,
  Header,
  IconButton,
  Loader,
  Typography,
} from '@/components';

import { FamilyScreenProps } from '@/navigation/navigators/client/navigators';
import { TouchableOpacity, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import TrashIcon from '@/assets/icons/trash.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import EditIcon from '@/assets/icons/edit.svg';

import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { styles } from './styles';
import { NewMemberTypeModal } from './components';
import { useState } from 'react';
import { Routes } from '@/navigation/helpers/Routes';
import { useActionMiddleware } from '@/hooks';
import { OPACITY } from '@/constants';

interface Props extends FamilyScreenProps<Routes.FAMILY_DETAIL> {
  id: number;
}

type ModalTypes = 'new_member' | 'unfriend' | '';

export const FamilyDetailScreen = ({ id, navigation }: Props) => {
  const [modalType, setModalType] = useState<ModalTypes>('');

  const { family, isLoading, onUnfriend } = useData(id);

  const onOpenModal = useActionMiddleware((modalType: ModalTypes) => {
    setModalType(modalType);
  });

  const onOpenNicknameEditForm = useActionMiddleware(() => {
    navigation.navigate(Routes.FAMILY_NICKNAME_FORM);
  });

  return (
    <>
      <Loader visible={isLoading} />

      <SafeAreaView style={styles.wrapper}>
        <View style={styles.container}>
          <Container gap="small">
            <Header
              leftIcon={
                <IconButton onPress={navigation.goBack}>
                  <BackArrowIcon color={palette.text.default} />
                </IconButton>
              }
              rightIcon={
                !id && (
                  <IconButton
                    padding={0}
                    onPress={() => onOpenModal('new_member')}>
                    <PlusIcon color={palette.text.default} />
                  </IconButton>
                )
              }>
              {id ? family?.nickname : 'Profile'}
            </Header>
          </Container>

          <FamilyDetail
            id={id}
            renderNickname={
              !id &&
              family?.nickname !== undefined && (
                <TouchableOpacity
                  style={styles.nickname}
                  activeOpacity={OPACITY.ACTIVE}
                  onPress={onOpenNicknameEditForm}>
                  <Typography type="subHeadlineSemiBold">
                    {family?.nickname}
                  </Typography>
                  <EditIcon color={palette.text.hints} />
                </TouchableOpacity>
              )
            }
            renderUnfriend={
              !!id && (
                <View style={styles.footer}>
                  <TouchableOpacity
                    activeOpacity={OPACITY.ACTIVE}
                    style={styles.unfriend}
                    onPress={() => onOpenModal('unfriend')}>
                    <Typography type="button">Unfriend</Typography>
                    <TrashIcon color={palette.text.default} />
                  </TouchableOpacity>
                </View>
              )
            }
          />

          <NewMemberTypeModal
            onAddKid={() => navigation.navigate(Routes.CHILD_FORM, { id: 0 })}
            onAddParent={() =>
              navigation.navigate(Routes.USER_NAVIGATOR, { id: 0 })
            }
            onClose={() => setModalType('')}
            visible={modalType === 'new_member'}
          />

          <ConfirmModal
            onClose={() => setModalType('')}
            visible={modalType === 'unfriend'}
            onSubmit={onUnfriend}
            title="Unfriend?"
            isLastInStack={false}
          />
        </View>
      </SafeAreaView>
    </>
  );
};
