import {
  ChildCard,
  Container,
  Header,
  IconButton,
  PrimaryButton,
  TertiaryButton,
} from '@/components';
import { FlatList, SafeAreaView, View } from 'react-native';
import { ChildScreenProps, Routes } from '@/navigation';
import palette from '@/themes/palettes/light.palette';

import ArrowBackIcon from '@/assets/icons/back-arrow.svg';
import ArrowNextIcon from '@/assets/icons/chevron.svg';
import PlusIcon from '@/assets/icons/plus.svg';

import { styles } from './styles';
import { Child } from '@/bus/child';

export const ChildrenListScreen = ({
  navigation,
}: ChildScreenProps<Routes.CHILDREN_LIST>) => {
  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton size={24} onPress={navigation.goBack}>
              <ArrowBackIcon color={palette.text.default} />
            </IconButton>
          }>
          Add kid
        </Header>
      </Container>

      <FlatList
        data={[] as Child.Item[]}
        renderItem={({ item }) => (
          <ChildCard
            child={item}
            onPressEdit={() =>
              navigation.navigate(Routes.CHILD_FORM, { id: item.id })
            }
          />
        )}
      />

      <Container gap="small" style={styles.footer}>
        <View style={styles.footerContent}>
          <PrimaryButton
            rightIcon={PlusIcon}
            wrapperStyle={styles.button}
            onPress={() => navigation.navigate(Routes.CHILD_FORM, {})}>
            Add more
          </PrimaryButton>
          <PrimaryButton
            rightIcon={ArrowNextIcon}
            wrapperStyle={styles.button}
            onPress={() => {}}>
            Next
          </PrimaryButton>
        </View>
        <TertiaryButton onPress={() => {}}>I’ll do this later</TertiaryButton>
      </Container>
    </SafeAreaView>
  );
};
