import { Keyboard, TouchableOpacity, View, ScrollView } from 'react-native';
import { useEffect, useRef, useState } from 'react';

import { Container, Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { PrimaryButton } from '@/components/buttons';
import { Input } from '@/components/inputs';
import SaveIcon from '@/assets/icons/check-mark.svg';
import ExcitedFaceIcon from '@/assets/icons/toast/excited-face.svg';
import { styles } from './styles';

interface Props {
  visible: boolean;
  value: string;
  onClose: () => void;
  onChange: (emails: string) => void;
}

export const MultipleEmailsAreaModal = ({
  onClose,
  visible,
  onChange,
  value,
}: Props) => {
  const [emails, setEmails] = useState<string>('');
  const scrollViewRef = useRef<ScrollView | null>(null);

  const onSave = () => {
    onChange(emails);
    onClose();
  };

  useEffect(() => {
    if (visible) {
      setEmails(value);

      const keyboardDidShowListener = Keyboard.addListener(
        'keyboardDidShow',
        () => scrollViewRef.current?.scrollToEnd({ animated: true }),
      );

      return () => keyboardDidShowListener.remove();
    }
  }, [visible]);

  return (
    <ActionSheetLayout
      visible={visible}
      onClose={onClose}
      title="Guest with email">
      <ScrollView ref={scrollViewRef}>
        <Container gap="small">
          <View style={styles.description}>
            <ExcitedFaceIcon />
            <Typography type="bodySmall" style={styles.descriptionText}>
              {'Please separate emails with\n'} comma or semicolon
            </Typography>
          </View>
          <View style={styles.textArea}>
            <View style={styles.textContent}>
              <Input
                multiline
                maxChars={1000}
                style={styles.inputText}
                containerStyle={styles.inputContainer}
                placeholder="one@email.com, two@email.com, three@email.com"
                value={emails}
                onChangeText={setEmails}
              />
            </View>
          </View>
        </Container>
        <Container gap="small" style={styles.footer}>
          <PrimaryButton
            rightIcon={props => <SaveIcon {...props} height={15} width={15} />}
            onPress={onSave}>
            Add
          </PrimaryButton>
        </Container>
        <View style={styles.toFriendsBlock}>
          <TouchableOpacity onPress={onClose} activeOpacity={0.6}>
            <Typography type="footnote" style={styles.toFriendsButtonText}>
              + friends
            </Typography>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </ActionSheetLayout>
  );
};
