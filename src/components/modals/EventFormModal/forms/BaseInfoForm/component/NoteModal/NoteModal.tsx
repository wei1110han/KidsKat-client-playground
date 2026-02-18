import {
  Container,
  ExtendedScrollView,
  MultilineInput,
  ActionSheetLayout,
  PrimaryButton,
  SecondaryButton,
  PhoneActionsModal,
  NoteToHostInfoModal,
} from '@/components';

import CheckMark from '@/assets/icons/check-mark.svg';
import InfoIcon from '@/assets/icons/info.svg';
import { styles } from './styles';
import { Pressable } from 'react-native';
import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { ModalType, Props } from './types';

export const NoteModal = (props: Props) => {
  const {
    ref,
    value,
    title,
    buttonTitle,
    setValue,
    handleSubmitNote,
    modalType,
    setModalType,
    handleCloseModal,
  } = useData(props);

  return (
    <ActionSheetLayout
      visible={props.visible}
      onClose={props.onClose}
      title={title}
      rightIcon={
        props.type === 'noteToHost' ? (
          <Pressable onPress={() => setModalType(ModalType.HostInfo)}>
            <InfoIcon color={palette.text.darkDisabled} />
          </Pressable>
        ) : undefined
      }>
      <ExtendedScrollView scrollEnabled={false}>
        <Container>
          <MultilineInput
            inputRef={ref}
            containerStyle={styles.inputContainer}
            style={styles.input}
            wrapperStyle={styles.inputWrapper}
            value={value}
            placeholder={title}
            onChangeText={setValue}
            maxChars={500}
            shouldNotDisplayError
          />
        </Container>
      </ExtendedScrollView>

      <Container style={styles.footer}>
        <PrimaryButton
          rightIcon={(props) => <CheckMark {...props} width={12} height={12} />}
          onPress={handleSubmitNote}
          disabled={!!value?.length && !value?.trim()?.length}>
          {buttonTitle}
        </PrimaryButton>

        {props.type === 'noteToHost' && (
          <SecondaryButton
            disabled={!props?.phoneNumber}
            onPress={() => setModalType(ModalType.ContactFriend)}>
            Contact Friend
          </SecondaryButton>
        )}
      </Container>

      <NoteToHostInfoModal
        visible={modalType === ModalType.HostInfo}
        onClose={handleCloseModal}
      />

      {props?.phoneNumber && (
        <PhoneActionsModal
          phone={props.phoneNumber}
          visible={modalType === ModalType.ContactFriend}
          onClose={handleCloseModal}
        />
      )}
    </ActionSheetLayout>
  );
};
