import {
  ConfirmModal,
  Container,
  Header,
  IconButton,
  Loader,
  TertiaryButton,
  Typography,
} from '@/components';

import { FamilyScreenProps } from '@/navigation/navigators/client/navigators';
import { SafeAreaView, TouchableOpacity, View } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import TrashIcon from '@/assets/icons/trash.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import EditIcon from '@/assets/icons/edit.svg';

import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { styles } from './styles';
import { NewMemberTypeModal, PhoneActionsModal } from './components';
import { useState } from 'react';
import { ScrollView } from 'react-native-gesture-handler';
import { Routes } from '@/navigation/helpers/Routes';

interface Props extends FamilyScreenProps<Routes.FAMILY_DETAIL> {
  id: number;
}

export const FamilyDetailScreen = ({ id, navigation }: Props) => {
  const [modalType, setModalType] = useState<'new_member' | 'unfriend' | ''>(
    '',
  );

  const { family, isLoading, sections, onUnfriend, phone, setPhone } =
    useData(id);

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
                !id ? (
                  <IconButton
                    padding={0}
                    onPress={() => setModalType('new_member')}>
                    <PlusIcon color={palette.text.default} />
                  </IconButton>
                ) : (
                  <TouchableOpacity
                    activeOpacity={0.6}
                    style={styles.unfriend}
                    onPress={() => setModalType('unfriend')}>
                    <Typography type="button">Unfriend</Typography>
                    <TrashIcon color={palette.text.default} />
                  </TouchableOpacity>
                )
              }>
              {id ? family?.nickname : 'Profile'}
            </Header>
          </Container>

          <ScrollView style={styles.list}>
            {!id && family?.nickname !== undefined && (
              <TouchableOpacity
                style={styles.nickname}
                activeOpacity={0.6}
                onPress={() =>
                  navigation.navigate(Routes.FAMILY_NICKNAME_FORM)
                }>
                <Typography type="subHeadlineSemiBold">
                  {family?.nickname}
                </Typography>
                <EditIcon color={palette.text.hints} />
              </TouchableOpacity>
            )}

            {sections.map(({ data, title, renderComponent }, index) => (
              <View
                key={title}
                style={[
                  styles.section,
                  !index && { marginTop: 36 },
                  !index && !!id && { marginTop: 0 },
                ]}>
                <Typography type="subHeadlineSemiBold">{title}</Typography>

                <View style={styles.items}>
                  {data.map(child => renderComponent(child as any, id))}
                </View>
              </View>
            ))}
          </ScrollView>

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
            title="Want to unfriend?"
          />
          <PhoneActionsModal phone={phone} setPhone={setPhone} />
        </View>
      </SafeAreaView>
    </>
  );
};
