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
import { useState } from 'react';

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
            rightIcon={
              <IconButton padding={4} onPress={() => setValue(_value)}>
                <SearchIcon color={palette.text.hints} />
              </IconButton>
            }
            keyboardType="phone-pad"
          />
        </Container>

        <FlatList
          ListEmptyComponent={
            value ? (
              <Container gap="small" style={styles.empty}>
                {/* <EmptyIcon /> */}
                <Typography
                  style={styles.emptyTitle}
                  type="footnote"
                  color="tertiary">
                  No family found{'\n'}search with {value.replace(/\D/g, '')} or
                  +{value.replace(/\D/g, '')}
                </Typography>

                <SecondaryButton
                  wrapperStyle={styles.inviteButton}
                  disabled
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
          data={_value === value && value.replace(/\D/g, '') ? [items[0]] : []}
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
        {isClient && (
          <PrimaryButton disabled rightIcon={MessageIcon} onPress={onShare}>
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
