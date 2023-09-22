import { TouchableOpacity } from 'react-native';
import { getStyles } from './styles';

import CheckMark from '@/assets/icons/check-mark.svg';
import Close from '@/assets/icons/close.svg';

import palette from '@/themes/palettes/light.palette';

export interface Props {
  checked: boolean;
  onChange: (value: boolean) => void;
  disabled?: boolean;
}

export const Checkbox = ({ checked, disabled, onChange }: Props) => {
  const styles = getStyles({ checked, disabled });

  return (
    <TouchableOpacity
      disabled={disabled}
      style={styles.wrapper}
      onPress={() => onChange(!checked)}
      activeOpacity={0.6}>
      {disabled ? (
        <Close color={palette.text.disabled} />
      ) : (
        checked && <CheckMark color={palette.text.white} />
      )}
    </TouchableOpacity>
  );
};
