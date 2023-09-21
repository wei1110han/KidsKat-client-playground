import React from 'react';
import {StyleSheet, View, TextInput, TextInputProps, Text} from 'react-native';

import palette from '@/themes/palettes/light.palette';

interface Props extends TextInputProps {
  error?: string;
}

export const Input = ({style, editable, error, ...rest}: Props) => {
  const styles = getStyles({error, editable});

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

const getBorderColor = (props: Partial<Props>) => {
  if (props.editable === false) {
    return palette.icon.stroke;
  }

  if (props.error) {
    return palette.system.error;
  }

  return palette.text.hints;
};

const getStyles = (props: Partial<Props>) => {
  const borderColor = getBorderColor(props);

  return StyleSheet.create({
    root: {
      width: '100%',
    },
    inputContainer: {
      paddingHorizontal: 16,
      paddingVertical: 12,
      backgroundColor: palette.background.default,
      borderRadius: 50,
      borderWidth: 1,
      borderColor,
    },
    input: {
      fontSize: 14,
      color: palette.text.default,
    },
    error: {
      marginHorizontal: 16,
      marginVertical: 4,
      color: palette.system.error,
      fontSize: 11,
      lineHeight: 16,
    },
  });
};
