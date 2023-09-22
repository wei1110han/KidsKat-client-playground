import React from 'react';
import { View, TextInput, TextInputProps, Text } from 'react-native';

import { getStyles } from './styles';

export interface Props extends TextInputProps {
  error?: string;
}

export const Input = ({ style, editable, error, ...rest }: Props) => {
  const styles = getStyles({ error, editable });

  return (
    <View style={styles.root}>
      <View style={styles.inputContainer}>
        <TextInput
          style={[styles.input, style]}
          editable={editable}
          {...rest}
        />
      </View>
      <Text style={styles.error}>{error}</Text>
    </View>
  );
};
