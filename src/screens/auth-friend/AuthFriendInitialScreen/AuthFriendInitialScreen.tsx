import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import PlusIcon from '@/assets/icons/plus.svg';
import Icon from './assets/icon.svg';

import {
  Container,
  PrimaryButton,
  TertiaryButton,
  Typography,
} from '@/components';
import { styles } from './styles';
import { AuthFriendScreenProps } from '@/navigation';
import { Routes } from '@/navigation/helpers/Routes';

export const AuthFriendInitialScreen = ({
  navigation,
}: AuthFriendScreenProps<Routes.AUTH_FRIEND_INITIAL>) => {
  return (
    <SafeAreaView style={styles.wrapper}>
      <Container style={styles.container}>
        <View style={styles.content}>
          <Typography type="title">Add friends now?</Typography>
          <Icon />
        </View>

        <View style={styles.footer}>
          <PrimaryButton
            onPress={() => navigation.navigate(Routes.AUTH_FRIEND_LIST)}
            rightIcon={PlusIcon}>
            Add friends
          </PrimaryButton>

          <TertiaryButton
            onPress={() => navigation.navigate(Routes.FINISH_SIGN_UP)}>
            I’ll do this later
          </TertiaryButton>
        </View>
      </Container>
    </SafeAreaView>
  );
};
