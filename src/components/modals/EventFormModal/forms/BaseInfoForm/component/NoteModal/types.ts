export interface Props {
  visible: boolean;
  onClose: () => void;
  note: string;
  onChange: (value: string) => void;
  type?: 'noteToHost' | 'noteToFriend' | 'noteToGuests';
}
