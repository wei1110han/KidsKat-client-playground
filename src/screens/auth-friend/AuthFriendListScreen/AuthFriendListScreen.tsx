import {
  Container,
  FamilyCard,
  Header,
  IconButton,
  Input,
  InviteFriendModal,
  Loader,
  PrimaryButton,
  TertiaryButton,
  Typography,
} from '@/components';
import {
  FlatList,
  SafeAreaView,
  View,
  useWindowDimensions,
} from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import MessageIcon from '@/assets/icons/message.svg';
import SearchIcon from '@/assets/icons/search.svg';
import EmptyIcon from './assets/empty-state.svg';

import { AuthFriendScreenProps, Routes } from '@/navigation';
import palette from '@/themes/palettes/light.palette';
import { getStyles } from './styles';
import { useData } from './useData';

export const AuthFriendListScreen = ({
  navigation,
}: AuthFriendScreenProps<Routes.AUTH_FRIEND_LIST>) => {
  const { value, setValue, family, setFamily, onShare, items, isLoading } =
    useData();

  const { height } = useWindowDimensions();
  const styles = getStyles({ height });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Connect with families
        </Header>
      </Container>
      <View style={styles.content}>
        <Container>
          <Input
            value={value}
            onChangeText={setValue}
            placeholder="Phone number"
            rightIcon={<SearchIcon color={palette.text.hints} />}
          />
        </Container>

        {/* <FamilyCard
          onAdd={() =>
            setFamily({
              childrenCount: 0,
              petsCount: 0,
              nickname: 'Test',
              status: 'ACCEPTED',
            })
          }
          family={{
            childrenCount: 0,
            petsCount: 0,
            nickname: 'Test',
            status: 'ACCEPTED',
          }}
        /> */}

        <FlatList
          ListEmptyComponent={
            value ? (
              <View style={styles.empty}>
                <EmptyIcon />
                <Typography style={styles.emptyTitle} type="footnote">
                  It seems like this friend is not {'\n'} registered yet...
                </Typography>
              </View>
            ) : (
              <></>
            )
          }
          style={styles.list}
          contentContainerStyle={styles.listContainer}
          data={items}
          keyExtractor={({ id }) => `${id}`}
          renderItem={({ item }) => (
            <FamilyCard family={item} onAdd={() => setFamily(item)} />
          )}
        />
      </View>

      <Container gap="small" style={styles.footer}>
        <PrimaryButton rightIcon={MessageIcon} onPress={onShare}>
          Invite friend to KidsKat
        </PrimaryButton>

        <TertiaryButton
          onPress={() => navigation.navigate(Routes.FINISH_SIGN_UP)}>
          I’ll do this later
        </TertiaryButton>
      </Container>

      <InviteFriendModal family={family} onClose={() => setFamily(null)} />
      {isLoading && <Loader />}
    </SafeAreaView>
  );
};
