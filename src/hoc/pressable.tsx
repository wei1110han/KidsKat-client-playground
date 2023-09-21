import React, {FC} from 'react';
import {Pressable, PressableProps} from 'react-native';

export const pressable =
  <T,>(Component: FC<T & {pressed: boolean}>) =>
  (props: T & PressableProps) =>
    (
      <Pressable onPress={props.disabled ? () => {} : props.onPress}>
        {({pressed}) => (
          <Component {...props} pressed={props.disabled ? false : pressed} />
        )}
      </Pressable>
    );
