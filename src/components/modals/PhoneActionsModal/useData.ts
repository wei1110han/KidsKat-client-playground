import { openExternalLink } from '@/helpers';
import { useMemo, useCallback } from 'react';
import Clipboard from '@react-native-clipboard/clipboard';
import { ActionType } from './constants';

interface Props {
  phone: string;
  onClose: () => void;
}

export const useData = ({ phone, onClose }: Props) => {
  const clearedPhone = useMemo(() => phone.replace(/\D/g, ''), [phone]);

  const onCall = useCallback(async () => {
    const link = `tel:+${clearedPhone}`;

    await openExternalLink(link, onClose);
  }, [clearedPhone, onClose]);

  const onSms = useCallback(async () => {
    const link = `sms:+${clearedPhone}`;

    await openExternalLink(link, onClose);
  }, [clearedPhone, onClose]);

  const onCopy = useCallback(() => {
    Clipboard.setString(`+${clearedPhone}`);

    onClose();
  }, [clearedPhone, onClose]);

  const onWhatsApp = useCallback(async () => {
    const link = `whatsapp://send?phone=${clearedPhone}&text=Hello!`;

    await openExternalLink(
      link,
      onClose,
      "Unfortunately we couldn't open WhatsApp",
    );
  }, [clearedPhone, onClose]);

  const actionHandlers: Record<ActionType, () => void> = useMemo(
    () => ({
      phone: onCall,
      sms: onSms,
      copy: onCopy,
      whatsapp: onWhatsApp,
    }),
    [onCall, onSms, onCopy, onWhatsApp],
  );

  return { actionHandlers };
};
