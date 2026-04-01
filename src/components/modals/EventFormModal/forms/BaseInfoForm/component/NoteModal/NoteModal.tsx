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
import { IconRenderer } from '@/types';

export const NoteModal = (props: Props) => {
  const {
    ref,
    value,
    title,
    buttonTitle,
    isSubmitDisabled,
    setValue,
    handleSubmitNote,
    modalType,
    setModalType,
    handleCloseModal,
  } = useData(props);

  const renderIcon: IconRenderer = (iconProps) => (
    <CheckMark {...iconProps} width={12} height={12} />
  );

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
            wrapperStyle={styles.inputWrapper}
            value={value}
            placeholder={title}
            onChangeText={setValue}
            maxChars={200}
            shouldNotDisplayError
          />
        </Container>
      </ExtendedScrollView>

      <Container style={styles.footer}>
        <PrimaryButton
          rightIcon={renderIcon}
          onPress={handleSubmitNote}
          disabled={isSubmitDisabled}>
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
