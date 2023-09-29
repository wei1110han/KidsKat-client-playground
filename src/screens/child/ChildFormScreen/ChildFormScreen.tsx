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
  Container,
  Header,
  IconButton,
  Input,
  Loader,
  PrimaryButton,
  PrimarySelect,
  TertiaryButton,
  Typography,
} from '@/components';

import ArrowBackIcon from '@/assets/icons/back-arrow.svg';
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
  const { control, isDirty, isLoading, isValid, onSubmit, children } = useData({
    id: route.params?.id,
  });

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            !!children.length && (
              <IconButton size={24} onPress={navigation.goBack}>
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
                        type={type?.id || 'kid'}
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
          <PrimaryButton onPress={onSubmit} disabled={!isDirty || !isValid}>
            Save
          </PrimaryButton>
          <TertiaryButton
            onPress={() => {
              //todo: skip
            }}>
            I’ll do this later
          </TertiaryButton>
        </Container>
      </KeyboardAvoidingView>
      {isLoading && <Loader />}
    </SafeAreaView>
  );
};
