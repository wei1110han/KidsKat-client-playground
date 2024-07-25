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
import EmptyIcon from '@/layouts/ToastLayout/toasts/NewInfoToast/assets/dog.svg';

import { AuthFriendScreenProps } from '@/navigation';
import palette from '@/themes/palettes/light.palette';
import { getStyles } from './styles';
import { useData } from './useData';
import { Routes } from '@/navigation/helpers/Routes';
import { useState } from 'react';
import { useDebounce } from '@/hooks';

interface Props extends AuthFriendScreenProps<Routes.AUTH_FRIEND_LIST> {
  isClient?: boolean;
}

export const AuthFriendListScreen = ({ navigation, isClient }: Props) => {
  const [_value, set_value] = useState('');

  const {
    onCreate,
    value,
    setValue,
    family,
    setFamily,
    onShare,
    items,
    isLoading,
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
            isClient && (
              <IconButton onPress={navigation.goBack}>
                <BackArrowIcon color={palette.text.default} />
              </IconButton>
            )
          }>
          Connect with families
        </Header>
      </Container>
      <View style={styles.content}>
        <Container>
          <Input
            returnKeyType="search"
            placeholder="Phone number"
            value={_value}
            onChangeText={set_value}
            onSubmitEditing={() => setValue(_value)}
            rightIcon={
              // <IconButton padding={4} onPress={() => setValue(_value)}>
              <SearchIcon color={palette.text.hints} />
              // </IconButton>
            }
          />
        </Container>

        <FlatList
          ListEmptyComponent={
            value ? (
              <Container gap="small" style={styles.empty}>
                <EmptyIcon />
                <Typography
                  style={styles.emptyTitle}
                  type="footnote"
                  color="tertiary">
                  No results{'\n'}
                  {'\n'}Search with or without country code.
                  {'\n'}e.g. 9990001111 or +19990001111
                </Typography>

                <SecondaryButton
                  wrapperStyle={styles.inviteButton}
                  rightIcon={MessageIcon}
                  onPress={onShare}>
                  Invite friend to KidsKat
                </SecondaryButton>
              </Container>
            ) : (
              <></>
            )
          }
          style={styles.list}
          contentContainerStyle={styles.listContainer}
          data={
            useDebounce(_value === value && value.replace(/\D/g, ''), 100)
              ? items
              : []
          }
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
        {!isClient && (
          <PrimaryButton rightIcon={MessageIcon} onPress={onShare}>
            Invite friend to KidsKat
          </PrimaryButton>
        )}

        {!isClient && (
          <PrimaryButton
            onPress={() => navigation.navigate(Routes.FINISH_SIGN_UP)}>
            Skip
          </PrimaryButton>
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
