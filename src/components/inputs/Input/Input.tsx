import React, { ReactNode, forwardRef } from 'react';
import { View, TextInput, TextInputProps, Text, ViewStyle } from 'react-native';

import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';

export interface Props extends TextInputProps {
  error?: string;
  shouldNotDisplayError?: boolean;
  wrapperStyle?: ViewStyle;
  containerStyle?: ViewStyle | ViewStyle[];
  rightIcon?: ReactNode;
  maxChars?: number;
}

export const Input = forwardRef<TextInput, Props>(
  (
    {
      style,
      editable,
      error,
      shouldNotDisplayError,
      wrapperStyle,
      rightIcon,
      maxChars,
      containerStyle,
      keyboardType,
      ...rest
    },
    ref,
  ) => {
    const styles = getStyles({ error, editable, value: rest.value });

    return (
      <View style={wrapperStyle}>
        <View style={[styles.inputContainer, containerStyle]}>
          <TextInput
            {...rest}
            ref={ref}
            maxLength={maxChars}
            style={[styles.input, style]}
            editable={editable}
            placeholderTextColor={palette.text.hints}
          />
          {rightIcon}
        </View>
        {!shouldNotDisplayError && <Text style={styles.error}>{error}</Text>}
      </View>
    );
  },
);
