import React, { ReactNode } from 'react';
import { View, TextInput, TextInputProps, Text, ViewStyle } from 'react-native';

import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';

export interface Props extends TextInputProps {
  error?: string;
  shouldNotDisplayError?: boolean;
  wrapperStyle?: ViewStyle;
  rightIcon?: ReactNode;
}

export const Input = ({
  style,
  editable,
  error,
  shouldNotDisplayError,
  wrapperStyle,
  rightIcon,
  ...rest
}: Props) => {
  const styles = getStyles({ error, editable, value: rest.value });

  return (
    <View style={wrapperStyle}>
      <View style={styles.inputContainer}>
        <TextInput
          {...rest}
          style={[styles.input, style]}
          editable={editable}
          placeholderTextColor={palette.text.hints}
        />
        {rightIcon}
      </View>
      {!shouldNotDisplayError && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};
