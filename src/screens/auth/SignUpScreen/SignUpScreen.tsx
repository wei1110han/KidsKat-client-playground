import {
  Checkbox,
  Container,
  Header,
  IconButton,
  Input,
  PhoneInput,
  PrimaryButton,
  Typography,
} from '@/components';
import {
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  Text,
  View,
} from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import CheckMark from '@/assets/icons/check-mark.svg';

import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { styles } from './styles';
import { Controller } from 'react-hook-form';
import { isPhoneError } from '@/guards';
import { BEHAVIOR } from '@/constants';

export const SignUpScreen = () => {
  const { control, isDirty, isValid, onSubmit } = useData();

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small" style={styles.container}>
        <Header
          leftIcon={
            <IconButton size={24}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Create family’s account
        </Header>

        <KeyboardAvoidingView behavior={BEHAVIOR} style={{ flex: 1 }}>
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
                  placeholder="Give your family an awesome nickname *"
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
                  onChange={onChange}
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

                  <Typography type="footnote" error={!!error?.message}>
                    I accept{' '}
                    <Text style={styles.highlight}>Privacy Policy</Text> and{' '}
                    <Text style={styles.highlight}>Term & Conditions</Text>
                  </Typography>
                </View>
              )}
            />
          </ScrollView>

          <PrimaryButton
            disabled={isDirty || !isValid}
            onPress={onSubmit}
            rightIcon={props => (
              <CheckMark {...props} height={16} width={16} />
            )}>
            Confirm
          </PrimaryButton>
        </KeyboardAvoidingView>
      </Container>
    </SafeAreaView>
  );
};
