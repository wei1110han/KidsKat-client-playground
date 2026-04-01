import { Avatar, Typography } from '@/components/base';
import { type ViewProps, View } from 'react-native';
import { styles } from './styles';
import React from 'react';

interface Props {
  text: string | string[];
  buttons?: JSX.Element[];
  alignment?: 'vertical' | 'horizontal';
  withBorder?: boolean;
}

export const ContentCard = ({
  text,
  alignment = 'vertical',
  withBorder,
  buttons = [],
  style,
  children,
  ...props
}: Props & ViewProps) => {
  return (
    <View
      {...props}
      style={[styles.container, style, withBorder && styles.borderDefaults]}>
      <View
        style={[
          styles.wrapper,
          alignment === 'horizontal' && styles.horizontalWrapper,
        ]}>
        <Avatar height={60} width={60} type="KID" />

        <Typography type="poorStoryRegular" style={styles.text}>
          {text}
        </Typography>

        {children}
      </View>
      {!!buttons.length && (
        <View style={styles.buttonContainer}>
          {buttons.map((button, index) => (
            <React.Fragment key={index}>{button}</React.Fragment>
          ))}
        </View>
      )}
    </View>
  );
};
