import {
  ChildCard,
  Container,
  Header,
  IconButton,
  Loader,
  PrimaryButton,
  SecondaryButton,
  TertiaryButton,
} from '@/components';
import { FlatList, SafeAreaView, View } from 'react-native';
import { ChildScreenProps } from '@/navigation';
import palette from '@/themes/palettes/light.palette';

import ArrowBackIcon from '@/assets/icons/back-arrow.svg';
import ArrowNextIcon from '@/assets/icons/chevron.svg';
import PlusIcon from '@/assets/icons/plus.svg';

import { styles } from './styles';
import { useData } from './useData';
import { Routes } from '@/navigation/helpers/Routes';
import { useActionMiddleware } from '@/hooks';
import { Child } from '@/bus/child';

const transformChild = (child: Child.Item): Child.Item => ({
  ...child,
  family: {
    ...child.family,
    nickname: '',
  },
});

export const ChildrenListScreen = ({
  navigation,
}: ChildScreenProps<Routes.CHILDREN_LIST>) => {
  const { isLoading, items } = useData();

  const onNavigate = useActionMiddleware((id: number) => {
    navigation.push(Routes.CHILD_FORM, { id });
  });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <ArrowBackIcon color={palette.text.default} />
            </IconButton>
          }>
          Add kid
        </Header>
      </Container>

      <FlatList
        data={items}
        contentContainerStyle={styles.listContainer}
        renderItem={({ item, index }) => (
          <ChildCard
            wrapperStyle={index === items.length - 1 ? styles.lastChild : {}}
            child={transformChild(item)}
            onPressEdit={onNavigate}
          />
        )}
      />

      <Container gap="small" style={styles.footer}>
        <View style={styles.footerContent}>
          <SecondaryButton
            rightIcon={PlusIcon}
            wrapperStyle={styles.button}
            onPress={useActionMiddleware(() =>
              navigation.navigate(Routes.CHILD_FORM, {}),
            )}>
            Add another
          </SecondaryButton>
          <PrimaryButton
            rightIcon={ArrowNextIcon}
            wrapperStyle={styles.button}
            onPress={() => navigation.navigate(Routes.FINISH_SIGN_UP)}>
            Next
          </PrimaryButton>
        </View>
      </Container>

      <Loader visible={isLoading} />
    </SafeAreaView>
  );
};
