import {
  Container,
  FamilyCard,
  Header,
  IconButton,
  Input,
  InviteFriendModal,
  Loader,
  PrimaryButton,
  SecondaryButton,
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
import CheckMarkIcon from '@/assets/icons/check-mark.svg';

import { AuthFriendScreenProps } from '@/navigation';
import palette from '@/themes/palettes/light.palette';
import { getStyles } from './styles';
import { useData } from './useData';
import { Routes } from '@/navigation/helpers/Routes';

interface Props extends AuthFriendScreenProps<Routes.AUTH_FRIEND_LIST> {
  isClient?: boolean;
}

export const AuthFriendListScreen = ({ navigation, isClient }: Props) => {
  const {
    onCreate,
    value,
    setValue,
    family,
    setFamily,
    onShare,
    items,
    isLoading,
    wasSent,
    setWasSent,
    myFamily,
  } = useData();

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
            returnKeyType="search"
            placeholder="Phone number"
            rightIcon={<SearchIcon color={palette.text.hints} />}
            onSubmitEditing={({ nativeEvent: { text } }) => setValue(text)}
          />
        </Container>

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
          data={value ? items : []}
          keyExtractor={({ id }) => `${id}`}
          renderItem={({ item }) => (
            <FamilyCard
              family={item}
              isMine={item.id === myFamily?.id}
              onAdd={() => setFamily(item)}
            />
          )}
        />
      </View>

      <Container gap="small" style={styles.footer}>
        {isClient && wasSent && (
          <PrimaryButton
            rightIcon={props => (
              <CheckMarkIcon {...props} height={14} width={14} />
            )}
            onPress={() => {
              setWasSent(false);
              navigation.goBack();
            }}>
            Done
          </PrimaryButton>
        )}
        <SecondaryButton disabled rightIcon={MessageIcon} onPress={onShare}>
          Invite friend to KidsKat
        </SecondaryButton>

        {!isClient && (
          <TertiaryButton
            onPress={() => navigation.navigate(Routes.FINISH_SIGN_UP)}>
            I’ll do this later
          </TertiaryButton>
        )}
      </Container>

      <InviteFriendModal
        onCreate={onCreate}
        family={family}
        onClose={() => setFamily(null)}
      />
      <Loader visible={isLoading} />
    </SafeAreaView>
  );
};
