import {
  CodeInput,
  Container,
  Header,
  IconButton,
  Loader,
  TertiaryButton,
  Typography,
} from '@/components';
import { SafeAreaView, ScrollView, TouchableOpacity, View } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import { AuthScreenProps } from '@/navigation';
import { Routes } from '@/navigation';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useData } from './useData';

export const ConfirmPhoneScreen = ({
  navigation,
  route,
}: AuthScreenProps<Routes.CONFIRM_PHONE>) => {
  const { phone } = route.params;
  const { canResend, onResend, onConfirm, isLoading, error, setError } =
    useData({ ...route.params, isSignUp: route.params?.isSignUp });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small" style={styles.container}>
        <Header
          leftIcon={
            <IconButton size={24} onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Verify phone number
        </Header>
        <ScrollView scrollEnabled contentContainerStyle={styles.content}>
          <Typography type="footnote" style={styles.title}>
            Code is sent to {phone}
          </Typography>
          <CodeInput
            setError={setError}
            error={error}
            style={styles.input}
            onChange={onConfirm}
          />

          <TertiaryButton
            size="small"
            disabled={!canResend}
            onPress={onResend}
            style={styles.button}>
            I haven’t received my code
          </TertiaryButton>
        </ScrollView>
      </Container>

      {isLoading && <Loader />}
    </SafeAreaView>
  );
};
