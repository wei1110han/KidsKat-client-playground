import React, { ReactNode, RefObject } from 'react';
import { View, TextInput, TextInputProps, Text, ViewStyle } from 'react-native';

import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';

export interface Props extends TextInputProps {
  error?: string;
  shouldNotDisplayError?: boolean;
  wrapperStyle?: ViewStyle;
  containerStyle?: ViewStyle;
  rightIcon?: ReactNode;
  maxChars?: number;
  inputRef?: RefObject<TextInput>;
}

export const MultilineInput = ({
  style,
  editable,
  error,
  shouldNotDisplayError,
  wrapperStyle,
  rightIcon,
  containerStyle,
  maxChars,
  inputRef,
  ...rest
}: Props) => {
  const styles = getStyles({ error, editable, value: rest.value });

  const onChangeText = (value: string) => {
    const newValue = maxChars !== undefined ? value.slice(0, maxChars) : value;
    rest.onChangeText?.(newValue);
  };

  return (
    <View style={wrapperStyle}>
      <View style={[styles.inputContainer, containerStyle]}>
        <TextInput
          {...rest}
          ref={inputRef}
          placeholderTextColor={palette.text.hints}
          multiline
          style={[styles.input, style]}
          editable={editable}
          onChangeText={onChangeText}
        />
        {rightIcon}
      </View>
      {!shouldNotDisplayError && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};
