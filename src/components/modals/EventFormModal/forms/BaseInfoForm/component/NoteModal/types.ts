export interface Props {
  visible: boolean;
  onClose: () => void;

  note: string;
  isNoteToHost?: boolean;
  onChange: (value: string) => void;
}
