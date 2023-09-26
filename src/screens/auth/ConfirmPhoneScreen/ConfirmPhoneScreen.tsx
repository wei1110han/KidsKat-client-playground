import {
  CodeInput,
  Container,
  Header,
  IconButton,
  Loader,
  Typography,
} from '@/components';
import { SafeAreaView, ScrollView, TouchableOpacity, View } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import { AuthScreenProps } from '@/navigation/AuthNavigator';
import { Routes } from '@/navigation';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useData } from './useData';

export const ConfirmPhoneScreen = ({
  navigation,
  route,
}: AuthScreenProps<Routes.CONFIRM_PHONE>) => {
  const { phone } = route.params;
  const { canResend, onResend, onConfirm, isLoading } = useData(route.params);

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
          <CodeInput style={styles.input} onChange={onConfirm} />
          <TouchableOpacity
            activeOpacity={0.6}
            disabled={!canResend}
            onPress={onResend}
            style={[styles.button, !canResend && styles.disabled]}>
            <Typography type="button">I haven’t received my code</Typography>
          </TouchableOpacity>
        </ScrollView>
      </Container>

      {isLoading && <Loader />}
    </SafeAreaView>
  );
};
