import React, { useRef } from 'react';
import { TextInput, TextInputProps, View } from 'react-native';
import { Typography } from '@/components/base';
import { Input } from '@/components/inputs';
import { styles } from './styles';

interface Props extends TextInputProps {
  error: string | undefined;
}

const MAX_NUM_LENGTH = 4;

const PassCodeInput = ({
  value,
  error,
  placeholder,
  onChangeText,
  ...rest
}: Props) => {
  const inputRef = useRef<TextInput>(null);

  const handleChangeText = (value: string) =>
    onChangeText?.(value.replace(/[^0-9]/g, ''));

  return (
    <View style={styles.container}>
      <Input
        {...rest}
        value={value}
        error={error}
        ref={inputRef}
        style={styles.input}
        onChangeText={handleChangeText}
        containerStyle={styles.inputContainer}
        keyboardType="numeric"
        maxChars={MAX_NUM_LENGTH}
      />
      {!value && placeholder && (
        <Typography
          color="hints"
          type="hintMedium"
          onPress={() => inputRef.current?.focus()}
          style={styles.placeholder}>
          {placeholder}
        </Typography>
      )}
    </View>
  );
};

export default PassCodeInput;
