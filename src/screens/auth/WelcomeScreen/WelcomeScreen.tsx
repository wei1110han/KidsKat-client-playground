import {
  PrimaryButton,
  Container,
  Typography,
  SecondaryButton,
} from '@/components';
import { SafeAreaView } from 'react-native';

import LogoIcon from './assets/logo.svg';
import ChevronIcon from '@/assets/icons/chevron.svg';

import { styles } from './styles';
import { AuthScreenProps } from '@/navigation/AuthNavigator';
import { Routes } from '@/navigation';

export const WelcomeScreen = ({
  navigation,
}: AuthScreenProps<Routes.WELCOME>) => {
  return (
    <SafeAreaView style={styles.wrapper}>
      <Container style={styles.content} gap="small">
        <Typography type="title">Welcome to KidsKat!</Typography>
        <LogoIcon />
      </Container>

      <Container style={styles.footer}>
        <PrimaryButton
          rightIcon={ChevronIcon}
          onPress={() => navigation.navigate(Routes.SIGN_UP)}>
          Get started
        </PrimaryButton>
        <SecondaryButton onPress={() => navigation.navigate(Routes.SIGN_IN)}>
          I already have an account
        </SecondaryButton>
      </Container>
    </SafeAreaView>
  );
};
