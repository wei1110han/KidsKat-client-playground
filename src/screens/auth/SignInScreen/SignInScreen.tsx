import {
  Container,
  Header,
  IconButton,
  Loader,
  PhoneInput,
  PrimaryButton,
} from '@/components';
import { Routes } from '@/navigation';
import { AuthScreenProps } from '@/navigation/AuthNavigator';
import palette from '@/themes/palettes/light.palette';
import { KeyboardAvoidingView, SafeAreaView, ScrollView } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import { useData } from './useData';
import { Controller } from 'react-hook-form';
import { isPhoneError } from '@/guards';
import { styles } from './styles';
import { BEHAVIOR } from '@/constants';

export const SignInScreen = ({
  navigation,
}: AuthScreenProps<Routes.SIGN_IN>) => {
  const { control, onSubmit, isDirty, isValid, isLoading } = useData();

  return (
    <SafeAreaView style={styles.wrapper}>
      <KeyboardAvoidingView style={styles.avoiding} behavior={BEHAVIOR}>
        <Container gap="small" style={styles.container}>
          <Header
            leftIcon={
              <IconButton size={24} onPress={navigation.goBack}>
                <BackArrowIcon color={palette.text.default} />
              </IconButton>
            }>
            Sign in
          </Header>
          <ScrollView
            scrollEnabled={false}
            contentContainerStyle={styles.scroll}>
            <Controller
              name="phone"
              control={control}
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <PhoneInput
                  value={value}
                  onChange={onChange}
                  error={
                    isPhoneError(error) ? error?.number?.message : undefined
                  }
                />
              )}
            />

            <PrimaryButton onPress={onSubmit} disabled={!isDirty || !isValid}>
              Sign in
            </PrimaryButton>
          </ScrollView>
        </Container>
      </KeyboardAvoidingView>

      {isLoading && <Loader />}
    </SafeAreaView>
  );
};
