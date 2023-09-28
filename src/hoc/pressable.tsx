import React, { FC } from 'react';
import { Pressable, PressableProps } from 'react-native';

interface Props extends PressableProps {
  wrapperStyle?: PressableProps['style'];
}

interface ComponentProps {
  pressed: boolean;
}

export const pressable =
  <T,>(Component: FC<T & ComponentProps>) =>
  (props: T & Props) =>
    (
      <Pressable
        style={props.wrapperStyle}
        onPress={props.disabled ? () => {} : props.onPress}>
        {({ pressed }) => (
          <Component {...props} pressed={props.disabled ? false : pressed} />
        )}
      </Pressable>
    );
