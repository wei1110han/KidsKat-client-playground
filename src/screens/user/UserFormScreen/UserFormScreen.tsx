import {
  ConfirmModal,
  Container,
  Header,
  IconButton,
  Input,
  Loader,
  PhoneInput,
  PrimaryButton,
  SecondaryButton,
  Typography,
} from '@/components';

import { UserScreenProps } from '@/navigation/navigators/client/navigators';
import {
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  View,
} from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import TrashIcon from '@/assets/icons/trash.svg';
import CloseIcon from '@/assets/icons/close.svg';

import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { Controller } from 'react-hook-form';
import { isPhoneError } from '@/guards';
import { styles } from './styles';
import { BEHAVIOR } from '@/constants';
import { Routes } from '@/navigation/helpers/Routes';

interface Props extends UserScreenProps<Routes.USER_FORM> {
  id: number;
}

export const UserFormScreen = ({ id, navigation, route }: Props) => {
  const {
    control,
    isOpenedConfirmModal,
    setIsOpenedConfirmModal,
    isDirty,
    isValid,
    onSubmit,
    isLastParent,
    onRemove,
    isLoading,
    resetField,
  } = useData({
    id,
  });
  return (
    <>
      <Loader visible={isLoading} />

      <SafeAreaView style={styles.wrapper}>
        <KeyboardAvoidingView style={styles.avoiding} behavior={BEHAVIOR}>
          <Container gap="small" style={styles.container}>
            <Header
              leftIcon={
                <IconButton onPress={navigation.goBack}>
                  <BackArrowIcon color={palette.text.default} />
                </IconButton>
              }>
              {id ? 'Parent profile' : 'Add parent'}
            </Header>

            <ScrollView style={styles.content} scrollEnabled>
              <Controller
                control={control}
                name="name"
                render={({
                  field: { onChange, value },
                  fieldState: { error },
                }) => (
                  <Input
                    value={value}
                    onChangeText={onChange}
                    maxChars={20}
                    placeholder="Name*"
                    error={error?.message}
                  />
                )}
              />
              <Controller
                control={control}
                name="phone"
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
              {!id && (
                <Typography type="footnote" color="secondary">
                  *This will create an account for this parent to join you in
                  managing activities together.
                </Typography>
              )}
            </ScrollView>
            <View style={styles.footer}>
              <View style={styles.buttons}>
                <PrimaryButton
                  disabled={!isDirty || !isValid}
                  wrapperStyle={[styles.button, !id && styles.full]}
                  rightIcon={props => (
                    <CheckMarkIcon {...props} height={16} width={16} />
                  )}
                  onPress={onSubmit}>
                  Save
                </PrimaryButton>
                {!!id && (
                  <SecondaryButton
                    wrapperStyle={styles.button}
                    rightIcon={props => (
                      <CloseIcon {...props} height={12} width={12} />
                    )}
                    onPress={navigation.goBack}>
                    Cancel
                  </SecondaryButton>
                )}
              </View>
              {!!id && (
                <SecondaryButton
                  rightIcon={TrashIcon}
                  onPress={() =>
                    isLastParent ? setIsOpenedConfirmModal(true) : onRemove()
                  }>
                  Remove user
                </SecondaryButton>
              )}
            </View>
          </Container>
        </KeyboardAvoidingView>

        <ConfirmModal
          visible={isOpenedConfirmModal}
          onClose={() => setIsOpenedConfirmModal(false)}
          onSubmit={() => {}}
          buttonTitle="Ok"
          subTitle={
            isLastParent
              ? // ? 'This will delete the family account since there must be at least one parent. Do you want to proceed? (or you can add another parent before removing this one)'
                'Your family must have at least one parent'
              : undefined
          }
          title={"You can't delete this parent"}
        />
      </SafeAreaView>
    </>
  );
};
