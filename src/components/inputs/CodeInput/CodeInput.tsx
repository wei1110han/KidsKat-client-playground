import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import { Text, TextInput, View, ViewProps } from 'react-native';

import palette from '@/themes/palettes/light.palette';
import { getStyles } from './styles';

const MAX_NUM_LENGTH = 4;

interface Props extends ViewProps {
  editable?: boolean;
  error?: string;
  onChange: (value: string) => void;
  setError?: Dispatch<SetStateAction<string>>;
}

export const CodeInput = ({
  error,
  editable,
  onChange,
  setError = () => {},
  ...rest
}: Props) => {
  const [value, setValue] = useState('');

  const ref = useRef<TextInput | null>(null);
  const styles = getStyles({ error, editable });

  useEffect(() => {
    ref.current?.focus();
  }, []);

  const onChangeText = (value: string) => {
    setError('');
    const numericOnly = value.replace(/[^0-9]/g, '');

    if (numericOnly.length <= MAX_NUM_LENGTH) {
      setValue(numericOnly);
      if (numericOnly.length === MAX_NUM_LENGTH) {
        return onChange(numericOnly);
      }
    }
  };

  return (
    <View {...rest} style={rest.style}>
      <View style={styles.wrapper}>
        <View style={styles.cell}>
          <TextInput
            ref={ref}
            value={value}
            onChangeText={onChangeText}
            keyboardType="numeric"
            style={styles.input}
            placeholder="1111"
            maxLength={MAX_NUM_LENGTH}
            placeholderTextColor={palette.text.hints}
          />
        </View>
      </View>
      <Text style={styles.error}>{error}</Text>
    </View>
  );
};
