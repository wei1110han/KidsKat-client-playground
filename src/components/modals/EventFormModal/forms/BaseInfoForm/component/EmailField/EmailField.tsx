import { IconButton } from '@/components/buttons';
import { Input } from '@/components/inputs';
import { View } from 'react-native';

import CloseIcon from '@/assets/icons/close.svg';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';

interface Props {
  value: string;
  onChange: (value: string) => void;

  onRemove: () => void;

  error?: string;
}

export const EmailField = ({ onChange, value, onRemove, error }: Props) => {
  return (
    <View style={styles.wrapper}>
      <Input
        containerStyle={[
          styles.fieldContainer,
          error ? {} : styles.fieldBorder,
        ]}
        wrapperStyle={styles.field}
        value={value}
        onChangeText={onChange}
        placeholder="email@email.com"
        keyboardType="email-address"
        autoCapitalize="none"
        error={error}
        importantForAutofill="no"
      />

      <IconButton
        contentContainerStyle={styles.icon}
        padding={2}
        onPress={onRemove}>
        <CloseIcon width={15} height={15} color={palette.text.hints} />
      </IconButton>
    </View>
  );
};
