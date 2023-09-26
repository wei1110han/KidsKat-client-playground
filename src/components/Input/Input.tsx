import React from 'react';
import { View, TextInput, TextInputProps, Text, ViewStyle } from 'react-native';

import { getStyles } from './styles';

export interface Props extends TextInputProps {
  error?: string;
  shouldNotDisplayError?: boolean;
  wrapperStyle?: ViewStyle;
}

export const Input = ({
  style,
  editable,
  error,
  shouldNotDisplayError,
  wrapperStyle,
  ...rest
}: Props) => {
  const styles = getStyles({ error, editable });

  return (
    <View style={wrapperStyle}>
      <View style={styles.inputContainer}>
        <TextInput
          {...rest}
          style={[styles.input, style]}
          editable={editable}
        />
      </View>
      {!shouldNotDisplayError && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};
