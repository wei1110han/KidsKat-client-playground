import {
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  View,
} from 'react-native';
import { useData } from './useData';
import { ChildScreenProps } from '@/navigation';
import {
  AvatarPicker,
  Checkbox,
  ConfirmModal,
  Container,
  Header,
  IconButton,
  Input,
  Loader,
  PrimaryButton,
  SecondaryButton,
  TertiaryButton,
  Typography,
} from '@/components';

import ArrowBackIcon from '@/assets/icons/back-arrow.svg';
import TrashIcon from '@/assets/icons/trash.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import CloseIcon from '@/assets/icons/close.svg';

import palette from '@/themes/palettes/light.palette';
import { Controller } from 'react-hook-form';
import { styles } from './styles';
import { TYPES } from './constants';
import { useAnimation } from './useAnimation';
import { Routes } from '@/navigation/helpers/Routes';

interface Props extends ChildScreenProps<Routes.CHILD_FORM> {
  navigateTo?: keyof typeof Routes;
  isAuth?: boolean;
}

export const ChildFormScreen = ({
  route,
  navigation,
  navigateTo = 'CHILDREN_LIST',
  isAuth,
}: Props) => {
  const { opacity, setIsOpened } = useAnimation();
  const {
    control,
    isDirty,
    isLoading,
    isValid,
    onSubmit,
    family,
    onRemove,
    isOpenedConfirmModal,
    setIsOpenedConfirmModal,
  } = useData({
    id: route.params?.id,
    navigateTo,
  });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            !isAuth &&
            !!family?.kids.length && (
              <IconButton
                onPress={() =>
                  route.params.id
                    ? navigation.goBack()
                    : //TODO: type it
                      navigation.navigate(Routes[navigateTo] as never)
                }>
                <ArrowBackIcon color={palette.text.default} />
              </IconButton>
            )
          }>
          {route.params?.id ? 'Kid profile' : 'Add kid'}
        </Header>
      </Container>

      <ScrollView style={styles.scroll}>
        <Controller
          control={control}
          name="avatar"
          render={({ field: { onChange, value } }) => (
            <Controller
              control={control}
              name="type"
              render={({ field: { onChange: onChangeType, value: type } }) => (
                <Container gap="small">
                  <View style={styles.avatar}>
                    <AvatarPicker
                      onChange={onChange}
                      value={value}
                      type={type?.id || 'KID'}
                    />
                  </View>

                  <View style={styles.checkboxes}>
                    <View style={styles.checkbox}>
                      <Checkbox
                        checked={type.id === 'KID'}
                        pressable={type.id === 'KID'}
                        onChange={() => onChangeType(TYPES[0])}
                      />
                      <Typography>Kid</Typography>
                    </View>

                    <View style={styles.checkbox}>
                      <Checkbox
                        checked={type.id === 'PET'}
                        pressable={type.id === 'PET'}
                        onChange={() => onChangeType(TYPES[1])}
                      />
                      <Typography>Pet</Typography>
                    </View>
                  </View>
                </Container>
              )}
            />
          )}
        />

        <Container gap="small" style={{ opacity }}>
          <Controller
            control={control}
            name="name"
            render={({
              field: { onChange, value, onBlur },
              fieldState: { error },
            }) => (
              <Input
                onChangeText={onChange}
                value={value}
                error={error?.message}
                onBlur={onBlur}
                placeholder="Name*"
                maxChars={20}
              />
            )}
          />
          <Controller
            control={control}
            name="age"
            render={({
              field: { onChange, value, onBlur },
              fieldState: { error },
            }) => (
              <Input
                onChangeText={onChange}
                value={`${value || ''}`}
                error={error?.message}
                onBlur={onBlur}
                placeholder="Age*"
                keyboardType="number-pad"
              />
            )}
          />
        </Container>
      </ScrollView>
      <Container gap="small" style={styles.footer}>
        <View style={styles.buttons}>
          <PrimaryButton
            wrapperStyle={styles.button}
            rightIcon={props => (
              <CheckMarkIcon {...props} height={16} width={16} />
            )}
            onPress={onSubmit}
            disabled={!isDirty || !isValid}>
            Save
          </PrimaryButton>

          {!!family?.kids.length && (
            <SecondaryButton
              rightIcon={props => (
                <CloseIcon {...props} height={12} width={12} />
              )}
              wrapperStyle={styles.button}
              onPress={() => navigation.navigate(navigateTo as any)}>
              Cancel
            </SecondaryButton>
          )}
        </View>
        {!!route.params?.id && (
          <SecondaryButton
            rightIcon={TrashIcon}
            onPress={() => setIsOpenedConfirmModal(true)}>
            Remove
          </SecondaryButton>
        )}
        {navigateTo === 'CHILDREN_LIST' && !family?.kids?.length && (
          <TertiaryButton
            onPress={() => navigation.navigate(Routes.AUTH_FRIEND_NAVIGATOR)}>
            I’ll do this later
          </TertiaryButton>
        )}
      </Container>

      <Loader visible={isLoading} />

      <ConfirmModal
        visible={isOpenedConfirmModal}
        onClose={() => setIsOpenedConfirmModal(false)}
        onSubmit={onRemove}
        title="Want to delete?"
      />
    </SafeAreaView>
  );
};
