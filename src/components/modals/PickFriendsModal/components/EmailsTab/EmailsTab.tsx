import { Container, Input } from '@/components';
import { View } from 'react-native';
import { FC } from 'react';
import { styles } from './styles';
import { MAX_CHARS_NUMBER, PLACEHOLDER } from './constants';

interface Props {
  savedEmails: string;
  setSavedEmails: (emails: string) => void;
}

export const EmailsTab: FC<Props> = ({ savedEmails, setSavedEmails }) => {
  return (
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
  );
};
