import { Typography } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';

import { styles } from './styles';

import { EventTypeButton, HintModal } from './components';
import { View } from 'react-native';
import { useModalState } from '@/hooks';
import { TYPES } from './constants';
import { Event } from '@/bus/event';

interface Props {
  visible: boolean;
  onClose: () => void;
  onNext: (type: Event.Types) => void;
  onOpenCopy: () => void;
}

export const TypePickerForm = ({ onNext, onOpenCopy, ...rest }: Props) => {
  const [isOpenedHints, setIsOpenedHints] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });

  return (
    <ActionSheetLayout {...rest} isLastInStack={!isOpenedHints} title="Add">
      <View style={styles.content}>
        <View style={styles.cardsContainer}>
          {TYPES.map(type => (
            <EventTypeButton
              key={type}
              onPress={() => onNext(type)}
              type={type}
            />
          ))}
        </View>
        <Typography
          type="button"
          style={styles.button}
          onPress={() => setIsOpenedHints(true)}>
          Which one to use?
        </Typography>
      </View>

      <HintModal
        visible={isOpenedHints}
        onClose={() => setIsOpenedHints(false)}
      />
    </ActionSheetLayout>
  );
};
