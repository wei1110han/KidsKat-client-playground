import {
  Animated,
  Text,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { Input } from '../Input';
import { getStyles } from './styles';

import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';

import palette from '@/themes/palettes/light.palette';
import { useAnimation } from './useAnimation';
import { COUNTRY_CODES } from '@/constants';
import { useMemo } from 'react';
import { Typography } from '../Typography';

type Value = {
  number: string;
  id: number;
};

export interface Props extends Omit<TextInputProps, 'onChange' | 'value'> {
  error?: string;
  onChange: (value: Value) => void;
  value: Value;
}

export const PhoneInput = ({ onChange, value, error, ...rest }: Props) => {
  const styles = getStyles({ error, ...rest });
  const { isOpened, setIsOpened, height, rotate } = useAnimation();

  const currentCode = useMemo(
    () => COUNTRY_CODES.find(({ id }) => id === value.id),
    [value],
  );

  const onChangeCountryCode = (id: number) => () => {
    onChange({ id, number: '' });
    setIsOpened(false);
  };

  return (
    <View>
      <View style={styles.wrapper}>
        <TouchableOpacity
          activeOpacity={0.6}
          style={styles.countryCode}
          onPress={() => setIsOpened(!isOpened)}>
          <Typography type="footnote">{currentCode?.code}</Typography>
          <Animated.View style={[{ transform: [{ rotate }] }]}>
            <ArrowIcon color={palette.text.default} />
          </Animated.View>
        </TouchableOpacity>
        <Input
          {...rest}
          wrapperStyle={styles.input}
          value={value.number}
          shouldNotDisplayError
          placeholder={currentCode?.placeholder}
        />
      </View>
      <Text style={styles.error}>{error}</Text>
      <Animated.View style={[styles.select, { height }]}>
        <View style={styles.options}>
          {COUNTRY_CODES.map(({ code, name, id }, index) => (
            <View
              style={[
                styles.option,
                COUNTRY_CODES.length - 1 === index && styles.lastOption,
              ]}
              key={id}>
              <TouchableOpacity
                activeOpacity={0.6}
                style={styles.touchable}
                onPress={onChangeCountryCode(id)}>
                <Typography type="subheadline">
                  {name} {code}
                </Typography>

                {currentCode?.id === id && (
                  <View style={styles.checkbox}>
                    <CheckMarkIcon
                      color={palette.icon.stroke}
                      height={18}
                      width={18}
                    />
                  </View>
                )}
              </TouchableOpacity>
            </View>
          ))}
        </View>
      </Animated.View>
    </View>
  );
};
