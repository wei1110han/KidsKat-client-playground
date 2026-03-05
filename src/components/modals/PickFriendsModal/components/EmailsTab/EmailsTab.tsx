import { Container, Input } from '@/components';
import { ScrollView, View } from 'react-native';
import { SaveButton } from '../SaveButton';
import { FC } from 'react';
import { styles } from './styles';
import { MAX_CHARS_NUMBER, PLACEHOLDER } from './constants';

interface Props {
  savedEmails: string;
  showSaveButton: boolean;
  setSavedEmails: (emails: string) => void;
  onSubmit: () => void;
}

export const EmailsTab: FC<Props> = ({
  savedEmails,
  showSaveButton,
  setSavedEmails,
  onSubmit,
}) => {
  return (
    <ScrollView>
      <Container gap="small">
        <View style={styles.textArea}>
          <View style={styles.textContent}>
            <Input
              multiline
              maxChars={MAX_CHARS_NUMBER}
              style={styles.inputText}
              containerStyle={styles.inputContainer}
              autoCapitalize="none"
              placeholder={PLACEHOLDER}
              value={savedEmails}
              onChangeText={setSavedEmails}
            />
          </View>
        </View>
      </Container>
      {showSaveButton && <SaveButton onPress={onSubmit} gap="xLarge" />}
    </ScrollView>
  );
};
