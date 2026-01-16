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
  ...props
}: Props & ViewProps) => {
  return (
    <View
      {...props}
      style={[
        styles.container,
        style,
        { ...(withBorder ? styles.borderDefaults : {}) },
      ]}>
      <View
        style={[
          styles.wrapper,
          { ...(alignment === 'horizontal' ? styles.horizontalWrapper : {}) },
        ]}>
        <Avatar height={60} width={60} type="KID" />
        {Array.isArray(text) ? (
          <View>
            {text.map(t => (
              <Typography key={t} type="poorStoryRegular">
                {t}
              </Typography>
            ))}
          </View>
        ) : (
          <Typography type="poorStoryRegular">{text}</Typography>
        )}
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
