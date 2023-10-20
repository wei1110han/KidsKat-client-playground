import {
  ConfirmModal,
  Container,
  Header,
  IconButton,
  Loader,
  TertiaryButton,
  Typography,
} from '@/components';
import { Routes } from '@/navigation';
import { FamilyScreenProps } from '@/navigation/navigators/client/navigators';
import { SafeAreaView, SectionList, View } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import TrashIcon from '@/assets/icons/trash.svg';
import PlusIcon from '@/assets/icons/plus.svg';

import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { styles } from './styles';
import { NewMemberTypeModal } from './components';
import { useState } from 'react';

interface Props extends FamilyScreenProps<Routes.FAMILY_DETAIL> {
  id: number;
}

export const FamilyDetailScreen = ({ id, navigation }: Props) => {
  const [modalType, setModalType] = useState<'new_member' | 'unfriend' | ''>(
    '',
  );

  const { family, isLoading, sections, onUnfriend } = useData(id);

  return (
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
                <TertiaryButton
                  rightIcon={TrashIcon}
                  size="small"
                  onPress={() => setModalType('unfriend')}>
                  Unfriend
                </TertiaryButton>
              )
            }>
            {id ? family?.nickname : 'Profile'}
          </Header>
        </Container>

        <SectionList
          style={styles.list}
          sections={sections as never}
          renderSectionHeader={({ section: { title } }) => (
            <Container gap="small" style={styles.sectionHeader}>
              <Typography type="subHeadlineSemiBold">{title}</Typography>
            </Container>
          )}
          contentContainerStyle={styles.content}
          renderItem={({ section: { renderComponent }, item }) =>
            renderComponent(item as any, id)
          }
        />
        <Loader visible={isLoading} />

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
      </View>
    </SafeAreaView>
  );
};

//TODO: Typing
