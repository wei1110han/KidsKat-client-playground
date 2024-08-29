import { ActionSheetLayout, Container, SecondaryButton } from '@/components';
import { Dispatch, SetStateAction } from 'react';
import { styles } from './styles';

import PhoneCallIcon from '@/assets/icons/phone-call.svg';
import PhoneSmsIcon from '@/assets/icons/phone-sms.svg';
import PhoneCopyIcon from '@/assets/icons/phone-copy.svg';
import { Linking } from 'react-native';

import Clipboard from '@react-native-clipboard/clipboard';
import { showToast } from '@/helpers';

interface Props {
  phone: string;
  setPhone: Dispatch<SetStateAction<string>>;
}

export const PhoneActionsModal = ({ phone, setPhone }: Props) => {
  const onCall = async () => {
    const url = `tel:+${phone.replace(/\D/g, '')}`;

    if (await Linking.canOpenURL(url)) {
      await Linking.openURL(url);
    }

    setPhone('');
  };

  const onSms = async () => {
    const url = `sms:+${phone.replace(/\D/g, '')}`;

    if (await Linking.canOpenURL(url)) {
      await Linking.openURL(url);
    }

    setPhone('');
  };

  const onCopy = () => {
    Clipboard.setString(`+${phone.replace(/\D/g, '')}`);

    setPhone('');
  };

  const onWhatsApp = async () => {
    const link = `whatsapp://send?phone=${phone.replace(
      /\D/g,
      '',
    )}&text=Hello!`;

    if (await Linking.canOpenURL(link)) {
      await Linking.openURL(link);
    } else {
      showToast({
        title: "Unfortunately we couldn't open WhatsApp",
        type: 'error',
        position: 'top',
      });
    }

    setPhone('');
  };

  return (
    <ActionSheetLayout
      isLastInStack
      title={phone}
      onClose={() => setPhone('')}
      visible={!!phone}>
      <Container gap="small" style={styles.container}>
        <SecondaryButton onPress={onCall} rightIcon={PhoneCallIcon}>
          Phone call
        </SecondaryButton>
        <SecondaryButton onPress={onSms} rightIcon={PhoneSmsIcon}>
          SMS
        </SecondaryButton>
        <SecondaryButton onPress={onWhatsApp} rightIcon={PhoneSmsIcon}>
          WhatsApp
        </SecondaryButton>
        <SecondaryButton onPress={onCopy} rightIcon={PhoneCopyIcon}>
          Copy
        </SecondaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
