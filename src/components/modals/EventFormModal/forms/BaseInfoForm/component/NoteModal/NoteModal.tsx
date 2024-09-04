import { Container, ExtendedScrollView } from '@/components/base';
import { MultilineInput } from '@/components/inputs';
import { ActionSheetLayout } from '@/components/layouts';
import { useEffect, useRef, useState } from 'react';

import CheckMark from '@/assets/icons/check-mark.svg';
import { PrimaryButton } from '@/components/buttons';
import { styles } from './styles';
import { ScrollView, TextInput } from 'react-native';
import { useKeyboardContext } from '@/hooks';

interface Props {
  visible: boolean;
  onClose: () => void;

  note: string;
  onChange: (value: string) => void;
}

export const NoteModal = ({ note, onChange, ...rest }: Props) => {
  const ref = useRef<TextInput>(null);

  const [value, setValue] = useState(note);

  const { isOpened } = useKeyboardContext();

  useEffect(() => {
    setValue(note);
  }, [note]);

  useEffect(() => {
    if (rest.visible) {
      ref.current?.focus();
    }
  }, [rest.visible]);

  console.log(isOpened);

  useEffect(() => {
    if (!isOpened) {
      rest.onClose();
    }
  }, [isOpened]);

  return (
    <ActionSheetLayout {...rest} title="Note from host">
      <ExtendedScrollView scrollEnabled={false}>
        <Container>
          <MultilineInput
            inputRef={ref}
            containerStyle={styles.inputContainer}
            style={styles.input}
            wrapperStyle={styles.inputWrapper}
            value={value}
            placeholder="Note from host"
            onChangeText={setValue}
            maxChars={500}
            shouldNotDisplayError
          />
        </Container>
      </ExtendedScrollView>

      <Container>
        <PrimaryButton
          rightIcon={props => <CheckMark {...props} width={12} height={12} />}
          onPress={() => {
            onChange(value);
            rest.onClose();
          }}>
          Save
        </PrimaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
