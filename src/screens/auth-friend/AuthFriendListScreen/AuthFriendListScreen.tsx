import React from 'react';
import {
  Container,
  GroupFormModal,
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
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import MessageIcon from '@/assets/icons/message.svg';
import SearchIcon from '@/assets/icons/search.svg';
import EmptyIcon from '@/assets/icons/toast/dog.svg';

import { AuthFriendScreenProps } from '@/navigation';
import palette from '@/themes/palettes/light.palette';
import { getStyles } from './styles';
import { useData } from './useData';
import { Routes } from '@/navigation/helpers/Routes';
import { useDebounce } from '@/hooks';
import { useModalState } from '@/hooks';
import { ItemCard } from './components';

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
    myFamily,
    _value,
    set_value,
    onConnect,
  } = useData({ navigation });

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
          Connect with friends
        </Header>
      </Container>
      <View style={styles.content}>
        <Container>
          <Input
            returnKeyType="search"
            placeholder="Phone number or Group code"
            value={_value}
            onChangeText={set_value}
            onSubmitEditing={() => setValue(_value)}
            rightIcon={
              <IconButton padding={4} onPress={() => setValue(_value)}>
                <SearchIcon color={palette.text.hints} />
              </IconButton>
            }
          />
        </Container>

        <FlatList
          ListEmptyComponent={
            useDebounce(value && !isLoading, 200) ? (
              <Container gap="small" style={styles.empty}>
                <EmptyIcon />
                <Typography
                  style={styles.emptyTitle}
                  type="footnote"
                  color="tertiary">
                  No results{'\n'}
                  {'\n'}Search with or without country code.
                  {'\n'}e.g. 9990001111 or +19990001111
                  {'\n'}Group code starts with #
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
            useDebounce(_value === value && value.replace(/\D/g, ''), 200)
              ? items
              : []
          }
          keyExtractor={({ id }) => `${id}`}
          renderItem={({ item }) => (
            <ItemCard
              item={item}
              myFamily={myFamily}
              setFamily={setFamily}
              onConnect={onConnect}
            />
          )}
        />
      </View>

      <Container gap="small" style={styles.footer}>
        {!isClient && (
          <PrimaryButton
            onPress={() => navigation.navigate(Routes.FINISH_SIGN_UP)}>
            Skip
          </PrimaryButton>
        )}

        {!_value && (
          <View style={styles.inviteButtonContainer}>
            <SecondaryButton
              rightIcon={MessageIcon}
              wrapperStyle={styles.inviteButton}
              onPress={onShare}>
              Invite friend to KidsKat
            </SecondaryButton>
          </View>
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
