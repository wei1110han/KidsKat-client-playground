import { View, ViewProps } from 'react-native';
import { AvatarPickerModal } from '../modals';
import { useState } from 'react';
import { Avatar } from '../base';
import { IconButton } from '../buttons';

import EditIcon from '@/assets/icons/edit.svg';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';
import { Child } from '@/bus/child';
import { useModalState } from '@/hooks';

interface Props extends ViewProps {
  onChange: () => void;
  value: number;
  type: Child.Type;
}

export const AvatarPicker = ({ value, type, onChange, ...rest }: Props) => {
  const [visible, setVisible] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });

  return (
    <View {...rest}>
      <View style={styles.content}>
        <Avatar type={type} variation={value} height={80} width={80} />

        <View style={styles.buttonWrapper}>
          <IconButton onPress={() => setVisible(true)}>
            <EditIcon color={palette.text.hints} />
          </IconButton>
        </View>
      </View>
      <AvatarPickerModal
        type={type}
        onChange={onChange}
        value={value}
        visible={visible}
        onClose={() => setVisible(false)}
      />
    </View>
  );
};
