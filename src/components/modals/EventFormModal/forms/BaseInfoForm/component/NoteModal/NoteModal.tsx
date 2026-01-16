import { Container, ExtendedScrollView } from '@/components/base';
import { MultilineInput } from '@/components/inputs';
import { ActionSheetLayout } from '@/components/layouts';

import CheckMark from '@/assets/icons/check-mark.svg';
import InfoIcon from '@/assets/icons/info.svg';
import { PrimaryButton } from '@/components/buttons';
import { styles } from './styles';
import { Pressable } from 'react-native';
import { NoteToHostInfoModal } from '../../../../../NoteToHostInfoModal';
import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { Props } from './types';

export const NoteModal = (props: Props) => {
  const {
    ref,
    value,
    shouldShowInfoModal,
    title,
    buttonTitle,
    setValue,
    setShouldShowInfoModal,
    handleSubmitNote,
  } = useData(props);

  return (
    <ActionSheetLayout
      visible={props.visible}
      onClose={props.onClose}
      title={title}
      rightIcon={
        props.type === 'noteToHost' ? (
          <Pressable onPress={() => setShouldShowInfoModal(true)}>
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

      <Container>
        <PrimaryButton
          rightIcon={props => <CheckMark {...props} width={12} height={12} />}
          onPress={handleSubmitNote}
          disabled={!value.length}>
          {buttonTitle}
        </PrimaryButton>
      </Container>

      <NoteToHostInfoModal
        visible={shouldShowInfoModal}
        onClose={() => setShouldShowInfoModal(false)}
      />
    </ActionSheetLayout>
  );
};
