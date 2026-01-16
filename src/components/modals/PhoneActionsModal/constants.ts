import PhoneCallIcon from '@/assets/icons/phone-call.svg';
import PhoneSmsIcon from '@/assets/icons/phone-sms.svg';
import PhoneCopyIcon from '@/assets/icons/phone-copy.svg';

export enum ActionType {
  PHONE = 'phone',
  SMS = 'sms',
  WHATSAPP = 'whatsapp',
  COPY = 'copy',
}

export const ACTIONS = [
  {
    name: ActionType.PHONE,
    label: 'Phone call',
    icon: PhoneCallIcon,
  },
  {
    name: ActionType.SMS,
    label: 'SMS',
    icon: PhoneSmsIcon,
  },
  {
    name: ActionType.WHATSAPP,
    label: 'WhatsApp',
    icon: PhoneSmsIcon,
  },
  {
    name: ActionType.COPY,
    label: 'Copy',
    icon: PhoneCopyIcon,
  },
] as const;
