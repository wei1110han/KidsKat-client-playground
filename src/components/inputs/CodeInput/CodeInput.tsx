import {
  NativeSyntheticEvent,
  Pressable,
  Text,
  TextInput,
  TextInputKeyPressEventData,
  View,
  ViewProps,
} from 'react-native';
import { getStyles } from './styles';
import { Dispatch, SetStateAction, useEffect, useRef, useState } from 'react';
import palette from '@/themes/palettes/light.palette';

const CELLS = [0, 1, 2, 3];

interface Props extends ViewProps {
  editable?: boolean;
  error?: string;
  onChange: (value: string) => void;
  setError?: Dispatch<SetStateAction<string>>;
}

export const CodeInput = ({
  error,
  editable,
  onChange,
  setError = () => {},
  ...rest
}: Props) => {
  const [value, setValue] = useState('');

  const ref = useRef<(TextInput | null)[]>([]);
  const styles = getStyles({ error, editable });

  useEffect(() => {
    ref.current[0]?.focus();
  }, []);

  const onChangeText = (index: number) => (_value: string) => {
    setError('');
    const arr = value.split('').slice(0, CELLS.length - 1);

    arr[index] = _value[0] || '';

    const newValue = arr.join('');
    setValue(newValue);

    if (!_value) return;

    if (index + 1 === CELLS.length) {
      return onChange(newValue);
    }

    ref.current[index + 1]?.focus();
  };

  const onKeyPress =
    (index: number) =>
    (event: NativeSyntheticEvent<TextInputKeyPressEventData>) => {
      if (event.nativeEvent.key === 'Backspace') {
        ref.current[index - 1]?.focus();
      }
    };

  const onPress = () => {
    const index = value.length;
    const maxLength = CELLS.length;

    ref.current[index === maxLength ? maxLength - 1 : index]?.focus();
  };

  return (
    <View {...rest} style={rest.style}>
      <View style={styles.wrapper}>
        {CELLS.map(item => (
          <Pressable onPress={onPress} style={styles.cell} key={item}>
            <TextInput
              value={value.split('')[item] || ''}
              onChangeText={onChangeText(item)}
              onKeyPress={onKeyPress(item)}
              keyboardType="numeric"
              style={styles.input}
              placeholder="1"
              ref={_ref => (ref.current[item] = _ref)}
              placeholderTextColor={palette.text.hints}
            />
          </Pressable>
        ))}
      </View>
      <Text style={styles.error}>{error}</Text>
    </View>
  );
};
