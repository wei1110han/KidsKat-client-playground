import { Input, InputProps } from '@/components';
import { FC, useCallback } from 'react';
import { MAX_LENGTH } from './constants';

export const AgeNumberInput: FC<InputProps> = ({ onChangeText, ...props }) => {
  const onChange = useCallback(
    (text: string) => {
      const sanitized = text.replace(/\D/g, '');
      onChangeText?.(sanitized);
    },
    [onChangeText],
  );

  return (
    <Input
      onChangeText={onChange}
      placeholder="Age*"
      keyboardType="number-pad"
      maxChars={MAX_LENGTH}
      {...props}
    />
  );
};
