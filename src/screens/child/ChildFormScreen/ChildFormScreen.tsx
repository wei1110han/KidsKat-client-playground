import {
  KeyboardAvoidingView,
  SafeAreaView,
  ScrollView,
  View,
} from 'react-native';
import { useData } from './useData';
import { ChildScreenProps, Routes } from '@/navigation';
import {
  AvatarPicker,
  ConfirmModal,
  Container,
  Header,
  IconButton,
  Input,
  Loader,
  PrimaryButton,
  PrimarySelect,
  SecondaryButton,
  TertiaryButton,
  Typography,
} from '@/components';

import ArrowBackIcon from '@/assets/icons/back-arrow.svg';
import TrashIcon from '@/assets/icons/trash.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import CloseIcon from '@/assets/icons/close.svg';

import palette from '@/themes/palettes/light.palette';
import { BEHAVIOR } from '@/constants';
import { Controller } from 'react-hook-form';
import { styles } from './styles';
import { TYPES } from './constants';
import { useAnimation } from './useAnimation';

export const ChildFormScreen = ({
  route,
  navigation,
}: ChildScreenProps<Routes.CHILD_FORM>) => {
  const { opacity, setIsOpened } = useAnimation();
  const {
    control,
    isDirty,
    isLoading,
    isValid,
    onSubmit,
    children,
    onRemove,
    isOpenedConfirmModal,
    setIsOpenedConfirmModal,
  } = useData({
    id: route.params?.id,
  });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            !!children.length && (
              <IconButton
                onPress={() => navigation.navigate(Routes.CHILDREN_LIST)}>
                <ArrowBackIcon color={palette.text.default} />
              </IconButton>
            )
          }>
          {route.params?.id ? 'Edit' : 'Add'} kid
        </Header>
      </Container>
      <KeyboardAvoidingView behavior={BEHAVIOR} style={styles.avoiding}>
        <ScrollView style={styles.scroll}>
          <Controller
            control={control}
            name="avatar"
            render={({ field: { onChange, value } }) => (
              <Controller
                control={control}
                name="type"
                render={({
                  field: { onChange: onChangeType, value: type },
                }) => (
                  <Container gap="small">
                    <View style={styles.avatar}>
                      <AvatarPicker
                        onChange={onChange}
                        value={value}
                        type={type?.id || 'KID'}
                      />
                    </View>

                    <PrimarySelect
                      data={TYPES}
                      idKey="id"
                      onChange={item => {
                        onChangeType(item);
                        onChange(0);
                      }}
                      renderItem={({ value }) => (
                        <Typography type="bodySmall">{value}</Typography>
                      )}
                      renderTitle={<Typography>{type?.value}</Typography>}
                      selectedId={type?.id}
                      setIsOpened={setIsOpened}
                    />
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
                />
              )}
            />
            <Controller
              control={control}
              name="birthYear"
              render={({
                field: { onChange, value, onBlur },
                fieldState: { error },
              }) => (
                <Input
                  onChangeText={onChange}
                  value={`${value || ''}`}
                  error={error?.message}
                  onBlur={onBlur}
                  placeholder="Birth year*"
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
              rightIcon={CheckMarkIcon}
              onPress={onSubmit}
              disabled={!isDirty || !isValid}>
              Save
            </PrimaryButton>

            {!!children.length && (
              <SecondaryButton
                rightIcon={props => (
                  <CloseIcon {...props} height={12} width={12} />
                )}
                wrapperStyle={styles.button}
                onPress={() => navigation.navigate(Routes.CHILDREN_LIST)}>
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
          {!children.length && (
            <TertiaryButton
              onPress={() => navigation.navigate(Routes.AUTH_FRIEND_NAVIGATOR)}>
              I’ll do this later
            </TertiaryButton>
          )}
        </Container>
      </KeyboardAvoidingView>
      {isLoading && <Loader />}
      <ConfirmModal
        visible={isOpenedConfirmModal}
        onClose={() => setIsOpenedConfirmModal(false)}
        onSubmit={onRemove}
        title="Want to delete?"
      />
    </SafeAreaView>
  );
};
