import {
  Container,
  Header,
  IconButton,
  Loader,
  Typography,
} from '@/components';
import { Routes } from '@/navigation';
import { FamilyScreenProps } from '@/navigation/navigators/client/navigators';
import { SafeAreaView, SectionList, View } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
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
  const [isOpened, setIsOpened] = useState(false);

  const { family, isLoading, sections } = useData(id);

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
              !id && (
                <IconButton padding={0} onPress={() => setIsOpened(true)}>
                  <PlusIcon color={palette.text.default} />
                </IconButton>
              )
            }>
            {id ? family?.nickname : 'Profile'}
          </Header>
        </Container>

        <SectionList
          style={styles.list}
          sections={sections as any}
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
        {isLoading && <Loader />}
        <NewMemberTypeModal
          onAddKid={() => navigation.navigate(Routes.CHILD_FORM, { id: 0 })}
          onAddParent={() =>
            navigation.navigate(Routes.USER_NAVIGATOR, { id: 0 })
          }
          onClose={() => setIsOpened(false)}
          visible={isOpened}
        />
      </View>
    </SafeAreaView>
  );
};

//TODO: Typing
