import {
  PrimaryButton,
  Container,
  Typography,
  SecondaryButton,
} from '@/components';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import LogoIcon from './assets/logo.svg';
import ChevronIcon from '@/assets/icons/chevron.svg';

import { styles } from './styles';

import { AuthScreenProps } from '@/navigation';
import { Routes } from '@/navigation/helpers/Routes';

export const WelcomeScreen = ({
  navigation,
}: AuthScreenProps<Routes.WELCOME>) => {
  return (
    <>
      <View style={styles.logo}>
        <LogoIcon style={styles.icon} />
      </View>
      <SafeAreaView style={styles.wrapper}>
        <Container style={styles.content} gap="small">
          <Typography style={styles.title} type="title">
            Let’s Playdate!
          </Typography>
        </Container>

        <Container style={styles.footer}>
          <PrimaryButton
            rightIcon={ChevronIcon}
            onPress={() => navigation.navigate(Routes.SIGN_UP)}>
            Create account
          </PrimaryButton>
          <SecondaryButton onPress={() => navigation.navigate(Routes.SIGN_IN)}>
            Sign in
          </SecondaryButton>
        </Container>
      </SafeAreaView>
    </>
  );
};
