import {
  Avatar,
  ConfirmModal,
  Container,
  Header,
  IconButton,
  Input,
  Loader,
  PhoneInput,
  PrimaryButton,
  TagLabel,
  TertiaryButton,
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
    user,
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
              <View style={styles.avatar}>
                <Avatar type={'PARENT'} variation={1} size={76} />
                {user?.id === id && (
                  <View style={styles.labels}>
                    <View style={styles.meWrapper}>
                      {user?.id === id && (
                        <Typography type="tagLabel" color="white">
                          me
                        </Typography>
                      )}
                    </View>
                  </View>
                )}
              </View>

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
                {!!id && (
                  <TertiaryButton
                    wrapperStyle={styles.button}
                    rightIcon={TrashIcon}
                    onPress={() => setIsOpenedConfirmModal(true)}>
                    Delete profile
                  </TertiaryButton>
                )}
                <PrimaryButton
                  disabled={!isDirty || !isValid}
                  wrapperStyle={[styles.button, !id && styles.full]}
                  rightIcon={props => (
                    <CheckMarkIcon {...props} height={16} width={16} />
                  )}
                  onPress={onSubmit}>
                  Save
                </PrimaryButton>
              </View>
            </View>
          </Container>
        </KeyboardAvoidingView>

        <ConfirmModal
          visible={isOpenedConfirmModal}
          onClose={() => setIsOpenedConfirmModal(false)}
          onSubmit={onRemove}
          buttonTitle="Ok"
          title="Want to delete?"
        />
      </SafeAreaView>
    </>
  );
};
