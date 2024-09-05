import { Typography } from '@/components/base';
import moment from 'moment-timezone';
import { styles } from './styles';
import { Pressable, View } from 'react-native';

import { PickerModal } from './PickerModal';
import { useModalState } from '@/hooks';

interface Props {
  value: Date;
  onChange: (date: Date) => void;
  isStartDate?: boolean;
}

export const Picker = ({ onChange, value, isStartDate }: Props) => {
  const [isOpened, setIsOpened] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });

  return (
    <View style={styles.wrapper}>
      <Pressable onPress={() => setIsOpened(true)}>
        <Typography type="button">
          {moment(value).format('MMM D  h:mm a')}
        </Typography>
      </Pressable>

      {isOpened && (
        <PickerModal
          onClose={() => setIsOpened(false)}
          date={value}
          onChange={onChange}
          isStartDate={isStartDate}
        />
      )}
    </View>
  );
};
