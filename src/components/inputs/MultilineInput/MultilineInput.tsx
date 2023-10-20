import React, { ReactNode } from 'react';
import { View, TextInput, TextInputProps, Text, ViewStyle } from 'react-native';

import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';

export interface Props extends TextInputProps {
  error?: string;
  shouldNotDisplayError?: boolean;
  wrapperStyle?: ViewStyle;
  containerStyle?: ViewStyle;
  rightIcon?: ReactNode;
}

export const MultilineInput = ({
  style,
  editable,
  error,
  shouldNotDisplayError,
  wrapperStyle,
  rightIcon,
  containerStyle,
  ...rest
}: Props) => {
  const styles = getStyles({ error, editable, value: rest.value });

  return (
    <View style={wrapperStyle}>
      <View style={[styles.inputContainer, containerStyle]}>
        <TextInput
          {...rest}
          placeholderTextColor={palette.text.hints}
          multiline
          style={[styles.input, style]}
          editable={editable}
        />
        {rightIcon}
      </View>
      {!shouldNotDisplayError && <Text style={styles.error}>{error}</Text>}
    </View>
  );
};
