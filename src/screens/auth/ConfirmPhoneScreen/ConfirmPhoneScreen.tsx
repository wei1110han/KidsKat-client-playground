import {
  CodeInput,
  Container,
  Header,
  IconButton,
  Loader,
  TertiaryButton,
  Typography,
} from '@/components';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import { AuthScreenProps } from '@/navigation';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useData } from './useData';
import { Routes } from '@/navigation/helpers/Routes';
import TimerView from '@/components/TimerView/TimerView';

interface Props extends AuthScreenProps<Routes.CONFIRM_PHONE> {
  isFromUser?: boolean;
}

export const ConfirmPhoneScreen = ({
  navigation,
  route,
  isFromUser,
}: Props) => {
  const { phone } = route.params;

  const {
    canResend,
    onResend,
    canSend,
    onConfirm,
    isLoading,
    error,
    setError,
    counter,
    timeLeft,
  } = useData({
    ...route.params,
    isSignUp: route.params?.isSignUp,
    isFromUser,
    parentId: route.params?.parentId,
  });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small" style={styles.container}>
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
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
          <TimerView
            style={styles.timer}
            timeEstimate={timeLeft}
            isShow={!canSend}
          />

          {counter < 5 && (
            <TertiaryButton
              size="small"
              disabled={!canResend}
              onPress={onResend}
              style={styles.button}>
              Resend the code
            </TertiaryButton>
          )}
        </ScrollView>
      </Container>

      <Loader visible={isLoading} />
    </SafeAreaView>
  );
};
