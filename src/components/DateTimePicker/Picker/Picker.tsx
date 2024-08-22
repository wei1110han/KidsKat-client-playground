import { Typography } from '@/components/base';
import moment from 'moment-timezone';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { styles } from './styles';
import { Pressable, View } from 'react-native';

import NativePicker from '@react-native-community/datetimepicker';
import palette from '@/themes/palettes/light.palette';
import { useState } from 'react';
import { PickerModal } from './PickerModal';
import { useModalState } from '@/hooks';

interface Props {
  value: Date;
  onChange: (date: Date) => void;
}

export const Picker = ({ onChange, value }: Props) => {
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
        />
      )}
    </View>
  );
};
