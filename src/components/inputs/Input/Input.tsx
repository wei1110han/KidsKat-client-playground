import React, { ReactNode, forwardRef } from 'react';
import { View, TextInput, TextInputProps, Text, ViewStyle } from 'react-native';
import { Typography } from '@/components/base';
import { getStyles } from './styles';
import palette from '@/themes/palettes/light.palette';

export interface Props extends TextInputProps {
  error?: string;
  shouldNotDisplayError?: boolean;
  wrapperStyle?: ViewStyle;
  containerStyle?: ViewStyle | ViewStyle[];
  rightIcon?: ReactNode;
  maxChars?: number;
  parseLinks?: boolean;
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
      parseLinks = false,
      ...rest
    },
    ref,
  ) => {
    const styles = getStyles({ error, editable, value: rest.value });

    const renderContent = (inputText: string | undefined) => {
      if (!parseLinks || !inputText) return inputText;

      const urlRegex = /(https?:\/\/[^\s]+)/g;
      const parts = inputText.split(urlRegex);

      return parts.map((part, index) => {
        if (part.match(urlRegex)) {
          const domain = part
            .replace(/^(?:https?:\/\/)?(?:www\.)?/i, '')
            .split('/')[0];

          return (
            <Typography key={index} color="blue" isUnderline>
              {domain}
            </Typography>
          );
        }

        return <Typography key={index}>{part}</Typography>;
      });
    };

    return (
      <View style={wrapperStyle}>
        <View style={[styles.inputContainer, containerStyle]}>
          <TextInput
            {...rest}
            ref={ref}
            value={parseLinks ? undefined : rest.value}
            maxLength={maxChars}
            style={[styles.input, style]}
            editable={editable}
            placeholderTextColor={palette.text.hints}>
            {parseLinks ? renderContent(rest.value) : null}
          </TextInput>
          {rightIcon}
        </View>
        {!shouldNotDisplayError && <Text style={styles.error}>{error}</Text>}
      </View>
    );
  },
);
