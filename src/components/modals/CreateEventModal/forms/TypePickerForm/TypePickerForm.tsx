import { Event } from '@/bus/event';
import { ActionSheetLayout } from '@/components/layouts';
import { View } from 'react-native';

interface Props {
  visible: boolean;
  onClose: () => void;
  onNext: (type: Event.EventTypes) => void;
}

export const TypePickerForm = ({ onNext, ...rest }: Props) => {
  return (
    <ActionSheetLayout {...rest} title="New event">
      <View></View>
    </ActionSheetLayout>
  );
};
