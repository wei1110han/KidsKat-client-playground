import {
  Container,
  Header,
  IconButton,
  Input,
  Loader,
  MultilineInput,
  PrimaryButton,
} from '@/components';

import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';
import { KeyboardAvoidingView, SafeAreaView, ScrollView } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';

import palette from '@/themes/palettes/light.palette';
import { BEHAVIOR } from '@/constants';
import { styles } from './styles';
import { useData } from './useData';
import { Controller } from 'react-hook-form';
import { Routes } from '@/navigation/helpers/Routes';

export const SupportFormScreen = ({
  navigation,
}: ProfileScreenProps<Routes.SUPPORT_FORM>) => {
  const { control, isDirty, isValid, onSubmit, isLoading } = useData();

  // console.log('FjdsjfsjfdjsdjfsjdfjsdfjsdfjsjdfjsdfjsdfjsjfsjfsjdfjsfjsdfjsjfFjdsjfsjfdjsdjfsjdfjsdfjsdfjsjdfjsdfjsdfjsjfsjfsjdfjsfjsdfjsjfFjdsjfsjfdjsdjfsjdfjsdfjsdfjsjdfjsdfjsdfjsjfsjfsjdfjsfjsdfjsjfFjdsjfsjfdjsdjfsjdfjsdfjsdfjsjdfjsdfjsdfjsjfsjfsjdfjsfjsdfjsjfFjdsjfsjfdjsdjfsjdfjsdfjsdfjsjdfjsdfjsdfjsjfsjfsjdfjsfjsdfjsjfFjdsjfsjfdjsdjfsjdfjsdfjsdfjsjdfjsdfjsdfjsjfsjfsjdfjsfjsdfjsjfFjdsjfsjfdjsdjfsjdfjsdfjsdfjsjdfjsdfjsdfjsjfsjfsjdfjsfjsdfjsjf');

  return (
    <SafeAreaView style={styles.wrapper}>
      <Loader visible={isLoading} />

      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Contact us
        </Header>
      </Container>
      <KeyboardAvoidingView style={styles.avoiding} behavior={BEHAVIOR}>
        <ScrollView style={styles.scroll}>
          <Container style={styles.container} gap="small">
            <Controller
              control={control}
              name="message"
              render={({
                field: { value, onChange },
                fieldState: { error },
              }) => (
                <MultilineInput
                  error={error?.message}
                  onChangeText={onChange}
                  value={value}
                  style={styles.input}
                  containerStyle={styles.inputContainer}
                />
              )}
            />

            <Controller
              control={control}
              name="email"
              render={({
                field: { value, onChange },
                fieldState: { error },
              }) => (
                <Input
                  placeholder="Your email  (if you want us to get back)"
                  error={error?.message}
                  onChangeText={onChange}
                  value={value}
                  autoCapitalize="none"
                  keyboardType="email-address"
                />
              )}
            />
          </Container>
        </ScrollView>

        <Container gap="small" style={styles.footer}>
          <PrimaryButton
            disabled={!isValid || !isDirty}
            rightIcon={props => (
              <CheckMarkIcon {...props} height={15} width={15} />
            )}
            onPress={onSubmit}>
            Send
          </PrimaryButton>
        </Container>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
