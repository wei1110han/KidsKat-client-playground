import {
  KeyboardAvoidingView,
  ScrollView,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useData } from './useData';
import {
  Container,
  Header,
  IconButton,
  Input,
  Loader,
  PrimaryButton,
  SecondaryButton,
} from '@/components';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import CloseIcon from '@/assets/icons/close.svg';

import palette from '@/themes/palettes/light.palette';
import { FamilyScreenProps } from '@/navigation/navigators/client/navigators';
import { Routes } from '@/navigation/helpers/Routes';
import { styles } from './styles';
import { Controller } from 'react-hook-form';
import { BEHAVIOR } from '@/constants';

export const FamilyNicknameFormScreen = ({
  navigation,
}: FamilyScreenProps<Routes.FAMILY_NICKNAME_FORM>) => {
  const { control, isDirty, isLoading, onSubmit } = useData();

  return (
    <SafeAreaView style={styles.wrapper}>
      <Loader visible={isLoading} />
      <KeyboardAvoidingView style={styles.avoiding} behavior={BEHAVIOR}>
        <Container gap="small">
          <Header
            leftIcon={
              <IconButton onPress={navigation.goBack}>
                <BackArrowIcon color={palette.text.default} />
              </IconButton>
            }>
            Family account name
          </Header>
        </Container>
        <ScrollView scrollEnabled={false} style={styles.scroll}>
          <Container gap="small">
            <Controller
              control={control}
              name="nickname"
              render={({
                field: { onChange, value, onBlur },
                fieldState: { error },
              }) => (
                <Input
                  onChangeText={onChange}
                  value={value}
                  onBlur={onBlur}
                  error={error?.message}
                  maxChars={20}
                />
              )}
            />
          </Container>
        </ScrollView>
        <Container style={styles.footer}>
          <PrimaryButton
            onPress={onSubmit}
            disabled={!isDirty}
            wrapperStyle={styles.button}
            rightIcon={props => (
              <CheckMarkIcon {...props} height={12} width={12} />
            )}>
            Save
          </PrimaryButton>
          <SecondaryButton
            onPress={navigation.goBack}
            wrapperStyle={styles.button}
            rightIcon={props => (
              <CloseIcon {...props} height={12} width={12} />
            )}>
            Cancel
          </SecondaryButton>
        </Container>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};
