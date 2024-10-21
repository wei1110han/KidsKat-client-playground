import {
  KeyboardAvoidingView,
  Platform,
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
  ExtendedScrollView,
  Header,
  IconButton,
  Input,
  Loader,
  PrimaryButton,
  TertiaryButton,
  Typography,
} from '@/components';

import ArrowBackIcon from '@/assets/icons/back-arrow.svg';
import TrashIcon from '@/assets/icons/trash.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import ChevronIcon from '@/assets/icons/chevron.svg';
import palette from '@/themes/palettes/light.palette';
import { Controller } from 'react-hook-form';
import { styles } from './styles';
import { TYPES } from './constants';
import { useAnimation } from './useAnimation';
import { Routes } from '@/navigation/helpers/Routes';
import { BEHAVIOR } from '@/constants';
import { isUndefined } from '@/helpers/isUndefined';

interface Props extends ChildScreenProps<Routes.CHILD_FORM> {
  navigateTo?: keyof typeof Routes;
  isAuth?: boolean;
}

const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;

export const ChildFormScreen = ({
  route,
  navigation,
  navigateTo,
  isAuth,
}: Props) => {
  const { opacity } = useAnimation();
  const {
    control,
    isLoading,
    hasErrors,
    isSecondChild,
    onSubmit,
    family,
    onRemove,
    isOpenedConfirmModal,
    setIsOpenedConfirmModal,
  } = useData({
    id: route.params?.id,
    navigateTo,
    isAuth,
  });

  return (
    <Wrapper style={styles.wrapper} behavior={BEHAVIOR}>
      <SafeAreaView style={styles.wrapper}>
        <Container gap="small">
          <Header
            leftIcon={
              (!isAuth || !!route.params?.id) &&
              (!isAuth || !!family?.kids.length) && (
                <IconButton
                  onPress={() =>
                    route.params?.id || !navigateTo
                      ? navigation.goBack()
                      : navigation.navigate(Routes[navigateTo] as never)
                  }>
                  <ArrowBackIcon color={palette.text.default} />
                </IconButton>
              )
            }>
            {route.params?.id ? 'Kid' : 'Add kid'}
          </Header>
        </Container>
        <ExtendedScrollView style={styles.scroll}>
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
        </ExtendedScrollView>

        <Container gap="small" style={styles.footer}>
          <View style={styles.buttons}>
            {isAuth && !route.params?.id && isSecondChild && (
              <TertiaryButton
                wrapperStyle={styles.button}
                onPress={() => navigation.navigate(Routes.FINISH_SIGN_UP)}>
                I’ll do this later
              </TertiaryButton>
            )}
            {!!route.params?.id && (
              <TertiaryButton
                wrapperStyle={styles.button}
                rightIcon={TrashIcon}
                onPress={() => setIsOpenedConfirmModal(true)}>
                Delete profile
              </TertiaryButton>
            )}
            {isUndefined(route.params?.id) ? (
              <PrimaryButton
                wrapperStyle={styles.button}
                rightIcon={props => (
                  <ChevronIcon {...props} height={16} width={16} />
                )}
                onPress={onSubmit}
                disabled={!hasErrors}>
                Next
              </PrimaryButton>
            ) : (
              <PrimaryButton
                wrapperStyle={styles.button}
                rightIcon={props => (
                  <CheckMarkIcon {...props} height={16} width={16} />
                )}
                onPress={onSubmit}
                disabled={!hasErrors}>
                Save
              </PrimaryButton>
            )}
          </View>
        </Container>

        <Loader visible={isLoading} />

        <ConfirmModal
          visible={isOpenedConfirmModal}
          onClose={() => setIsOpenedConfirmModal(false)}
          onSubmit={onRemove}
          title="Delete profile?"
        />
      </SafeAreaView>
    </Wrapper>
  );
};
