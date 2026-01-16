import {
  Avatar,
  ConfirmModal,
  Container,
  ExtendedScrollView,
  Header,
  IconButton,
  Input,
  Loader,
  PhoneInput,
  PrimaryButton,
  TertiaryButton,
  Typography,
} from '@/components';

import { UserScreenProps } from '@/navigation/navigators/client/navigators';
import {
  KeyboardAvoidingView,
  Platform,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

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
import { useModalState, useSubscription } from '@/hooks';
import { showToast } from '@/helpers';

const Wrapper = Platform.OS === 'ios' ? KeyboardAvoidingView : View;

interface Props extends UserScreenProps<Routes.USER_FORM> {
  id: number;
}

export const UserFormScreen = ({ id, navigation, route }: Props) => {
  const { checkThatUserIsSubscriptionKeeper, checkThatUserCanBeRemoved } =
    useSubscription();

  const [isOpenedLastParentConfirmation, setIsOpenedLastParentConfirmation] =
    useModalState({
      defaultValue: false,
      close: () => false,
    });

  const {
    control,
    isOpenedConfirmModal,
    setIsOpenedConfirmModal,
    isDirty,
    isValid,
    onSubmit,
    onRemove,
    isLoading,
    resetField,
    user,
    isLastParent,
  } = useData({
    id,
  });

  const checkAvailabilityForTheDeletion = () => {
    if (!checkThatUserCanBeRemoved(id)) {
      return showToast({
        type: 'error',
        position: 'bottom',
        props: {
          icon: 'excited_face',
        },
        title:
          "You are currently subscribed to the 'Unlimited' plan. Please unsubscribe before deleting your profile.",
      });
    }

    setIsOpenedConfirmModal(true);
  };

  return (
    <>
      <Loader visible={isLoading} />

      <Wrapper style={styles.wrapper} behavior={BEHAVIOR}>
        <SafeAreaView style={styles.wrapper}>
          <Container gap="small" style={styles.container}>
            <Header
              leftIcon={
                <IconButton onPress={navigation.goBack}>
                  <BackArrowIcon color={palette.text.default} />
                </IconButton>
              }>
              {id ? 'Parent | planner' : 'Add parent or planner'}
            </Header>

            <ExtendedScrollView style={styles.content} scrollEnabled>
              <View style={styles.avatar}>
                <Avatar type={'PARENT'} variation={1} height={76} width={76} />
                {(user?.id === id || checkThatUserIsSubscriptionKeeper(id)) && (
                  <View style={styles.labels}>
                    {checkThatUserIsSubscriptionKeeper(id) && (
                      <View style={styles.subscriptionKeeperWrapper}>
                        <Typography type="tagLabel" color="white">
                          Subscription holder
                        </Typography>
                      </View>
                    )}
                    {user?.id === id && (
                      <View style={styles.meWrapper}>
                        {user?.id === id && (
                          <Typography type="tagLabel" color="white">
                            me
                          </Typography>
                        )}
                      </View>
                    )}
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
                  *You will be able to login with this phone number
                </Typography>
              )}
            </ExtendedScrollView>
            <View style={styles.footer}>
              <View style={styles.buttons}>
                {!!id && (
                  <TertiaryButton
                    wrapperStyle={styles.button}
                    rightIcon={TrashIcon}
                    onPress={checkAvailabilityForTheDeletion}>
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

          <ConfirmModal
            visible={isOpenedConfirmModal}
            onClose={() => setIsOpenedConfirmModal(false)}
            onSubmit={
              isLastParent
                ? () => setIsOpenedLastParentConfirmation(true)
                : onRemove
            }
            buttonTitle="Yes"
            title="Delete profile?"
          />

          <ConfirmModal
            subTitle="This is the only parent(planner) of this family account. Deleting this parent(planner) will delete the whole family account."
            visible={isOpenedLastParentConfirmation}
            onClose={() => setIsOpenedLastParentConfirmation(false)}
            onSubmit={onRemove}
            buttonTitle="Yes"
            title="Delete account?"
          />
        </SafeAreaView>
      </Wrapper>
    </>
  );
};
