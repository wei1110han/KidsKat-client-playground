import { Typography } from '@/components/base';
import moment from 'moment-timezone';
import { styles } from './styles';
import { Pressable } from 'react-native';

import { PickerModal } from './PickerModal';
import { useModalState } from '@/hooks';
import { FORMAT_BY_TYPE } from './constants';

interface Props {
  value: Date;
  onChange: (date: Date) => void;
  isStartDate?: boolean;
  type?: 'date' | 'dateTime';
}

export const Picker = ({
  onChange,
  value,
  isStartDate,
  type = 'dateTime',
}: Props) => {
  const [isOpened, setIsOpened] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });

  const formatString = FORMAT_BY_TYPE[type];

  return (
    <Pressable onPress={() => setIsOpened(true)} style={styles.wrapper}>
      <Typography type="button">
        {moment(value).format(formatString)}
      </Typography>

      {isOpened && (
        <PickerModal
          onClose={() => setIsOpened(false)}
          date={value}
          onChange={onChange}
          isStartDate={isStartDate}
          type={type}
        />
      )}
    </Pressable>
  );
};
