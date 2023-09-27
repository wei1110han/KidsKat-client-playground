import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import palette from '../../src/themes/palettes/light.palette';

interface Props {
  name: string;
  code: string;
  darkText?: boolean;
}

export const ColorPreview = ({ name, code, darkText }: Props) => {
  const textStyle = darkText && { color: palette.text.default };

  return (
    <View style={[styles.container, { backgroundColor: code }]}>
      <Text style={[styles.name, textStyle]}>{name}</Text>
      <Text style={[styles.code, textStyle]}>{code}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 172,
    width: '48%',
    borderRadius: 24,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-around',
    alignItems: 'center',
    paddingTop: 64,
    paddingBottom: 40,
  },
  name: {
    fontSize: 16,
    color: 'white',
  },
  code: {
    fontSize: 24,
    fontWeight: '600',
    color: 'white',
  },
});
