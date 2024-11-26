import { TouchableOpacity, TouchableOpacityProps, View } from 'react-native';
import { getStyles } from './styles';

import CheckMark from '@/assets/icons/check-mark.svg';
import Close from '@/assets/icons/close.svg';

import palette from '@/themes/palettes/light.palette';
import { IconButton } from '@/components/buttons';

export interface Props {
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
  pressable?: boolean;
}

export const Checkbox = ({
  checked,
  disabled,
  onChange,
  pressable = true,
}: Props) => {
  const styles = getStyles({ checked, disabled });

  return (
    <IconButton
      padding={8}
      pressable={!disabled || !pressable}
      onPress={() => onChange(!checked)}>
      <View style={styles.wrapper}>
        {disabled ? (
          <Close color={palette.text.disabled} />
        ) : (
          checked && <CheckMark color={palette.text.white} />
        )}
      </View>
    </IconButton>
  );
};
