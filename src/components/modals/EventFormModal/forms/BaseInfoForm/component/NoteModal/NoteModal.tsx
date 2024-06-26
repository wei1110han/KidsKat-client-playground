import { Container } from '@/components/base';
import { MultilineInput } from '@/components/inputs';
import { ActionSheetLayout } from '@/components/layouts';
import { useEffect, useState } from 'react';

import CheckMark from '@/assets/icons/check-mark.svg';
import { PrimaryButton } from '@/components/buttons';
import { styles } from './styles';

interface Props {
  visible: boolean;
  onClose: () => void;

  note: string;
  onChange: (value: string) => void;
}

export const NoteModal = ({ note, onChange, ...rest }: Props) => {
  const [value, setValue] = useState(note);

  useEffect(() => {
    setValue(note);
  }, [note]);

  return (
    <ActionSheetLayout {...rest} title="Note from host">
      <Container>
        <MultilineInput
          containerStyle={styles.inputContainer}
          style={styles.input}
          wrapperStyle={styles.inputWrapper}
          value={value}
          placeholder="Note from host"
          onChangeText={setValue}
          maxChars={500}
          shouldNotDisplayError
        />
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
