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
import {
  Animated,
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
} from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import { useData } from './useData';
import { Controller } from 'react-hook-form';
import { isPhoneError } from '@/guards';
import { styles } from './styles';
import { BEHAVIOR } from '@/constants';
import { useAnimation } from './useAnimation';

export const SignInScreen = ({
  navigation,
}: AuthScreenProps<Routes.SIGN_IN>) => {
  const { control, onSubmit, isDirty, isValid, isLoading } = useData();
  const { opacity, setIsOpened } = useAnimation();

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
                  setIsOpened={setIsOpened}
                  error={
                    isPhoneError(error) ? error?.number?.message : undefined
                  }
                />
              )}
            />

            <Animated.View style={{ opacity }}>
              <PrimaryButton onPress={onSubmit} disabled={!isDirty || !isValid}>
                Sign in
              </PrimaryButton>
            </Animated.View>
          </ScrollView>
        </Container>
      </KeyboardAvoidingView>

      {isLoading && <Loader />}
    </SafeAreaView>
  );
};
