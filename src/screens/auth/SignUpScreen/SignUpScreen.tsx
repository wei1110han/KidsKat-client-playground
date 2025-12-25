import {
  Checkbox,
  Container,
  Header,
  IconButton,
  Input,
  Loader,
  PhoneInput,
  PrimaryButton,
  Typography,
} from '@/components';
import {
  KeyboardAvoidingView,
  Linking,
  ScrollView,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import CheckMark from '@/assets/icons/check-mark.svg';

import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { styles } from './styles';
import { Controller } from 'react-hook-form';
import { isPhoneError } from '@/guards';
import { BEHAVIOR } from '@/constants';
import { AuthScreenProps } from '@/navigation';

import { PRIVACY_POLICY_URL, TERMS_OF_USAGE_URL } from '@env';
import { Routes } from '@/navigation/helpers/Routes';

export const SignUpScreen = ({
  navigation,
}: AuthScreenProps<Routes.SIGN_UP>) => {
  const { control, isDirty, isValid, onSubmit, isLoading, resetField } =
    useData();

  return (
    <SafeAreaView style={styles.wrapper}>
      <KeyboardAvoidingView behavior={BEHAVIOR} style={styles.avoiding}>
        <Container gap="small" style={styles.container}>
          <Header
            leftIcon={
              <IconButton onPress={navigation.goBack}>
                <BackArrowIcon color={palette.text.default} />
              </IconButton>
            }>
            Create family account
          </Header>

          <ScrollView style={styles.form} contentContainerStyle={styles.scroll}>
            <Controller
              name="nickname"
              control={control}
              render={({
                field: { onChange, value, onBlur },
                fieldState: { error },
              }) => (
                <Input
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={error?.message}
                  placeholder="Family account name*"
                  maxChars={20}
                />
              )}
            />

            <Controller
              name="name"
              control={control}
              render={({
                field: { onChange, value, onBlur },
                fieldState: { error },
              }) => (
                <Input
                  onChangeText={onChange}
                  onBlur={onBlur}
                  value={value}
                  error={error?.message}
                  placeholder="Your name*"
                  maxChars={20}
                />
              )}
            />

            <Controller
              name="phone"
              control={control}
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <PhoneInput
                  value={value}
                  onChange={isFromInput => {
                    if (!isFromInput) {
                      return value => {
                        resetField('phone', {
                          defaultValue: value,
                          keepDirty: true,
                          keepTouched: true,
                        });
                      };
                    }

                    return onChange;
                  }}
                  error={
                    isPhoneError(error) ? error?.number?.message : undefined
                  }
                />
              )}
            />

            <Controller
              name="accepted"
              control={control}
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <View style={styles.checkbox}>
                  <Checkbox checked={!!value} onChange={onChange} />

                  <Typography
                    type="footnote"
                    color={!!error?.message ? 'error' : 'default'}>
                    I accept{' '}
                    <Text
                      style={styles.highlight}
                      onPress={() => Linking.openURL(PRIVACY_POLICY_URL)}>
                      Privacy Policy
                    </Text>{' '}
                    and{' '}
                    <Text
                      style={styles.highlight}
                      onPress={() => Linking.openURL(TERMS_OF_USAGE_URL)}>
                      Terms
                    </Text>
                  </Typography>
                </View>
              )}
            />
          </ScrollView>

          <PrimaryButton
            disabled={!isDirty || !isValid}
            onPress={onSubmit}
            rightIcon={props => (
              <CheckMark {...props} height={16} width={16} />
            )}>
            Confirm
          </PrimaryButton>
        </Container>
      </KeyboardAvoidingView>

      <Loader visible={isLoading} />
    </SafeAreaView>
  );
};
