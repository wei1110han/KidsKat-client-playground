export interface Props {
  visible: boolean;
  onClose: () => void;
  note: string;
  onChange: (value: string) => void;
  type?: 'noteToHost' | 'noteToFriend' | 'noteToGuests';
  phoneNumber?: string;
}

export enum ModalType {
  None = 'none',
  ContactFriend = 'contact-friend',
  HostInfo = 'host-info',
}
