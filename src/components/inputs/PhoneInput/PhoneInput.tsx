import {
  Animated,
  Text,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { getStyles } from './styles';

import ArrowIcon from '@/assets/icons/dropdown-arrow.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';

import palette from '@/themes/palettes/light.palette';
import { useAnimation } from './useAnimation';
import { COUNTRY_CODES, OPACITY } from '@/constants';
import { Dispatch, SetStateAction, useEffect, useMemo } from 'react';
import { Typography } from '../../base';

import Input, { MaskInputProps } from 'react-native-mask-input';

type Value = {
  number?: string;
  id: number;
};

export interface Props extends Omit<TextInputProps, 'onChange' | 'value'> {
  error?: string;
  onChange: (isFromInput: boolean) => (value: Value) => void;
  value: Value;
  setIsOpened?: Dispatch<SetStateAction<boolean>>;
}

export const PhoneInput = ({
  setIsOpened: _setIsOpened = () => {},
  onChange,
  value,
  error,
  ...rest
}: Props) => {
  const styles = getStyles({ error, value: value.number || '', ...rest });
  const { isOpened, setIsOpened, height, rotate } = useAnimation();

  const currentCode = useMemo(
    () => COUNTRY_CODES.find(({ id }) => id === value.id),
    [value],
  );

  const onChangeCountryCode = (id: number) => () => {
    onChange(false)({ id, number: '' });
    setIsOpened(false);
  };

  const onChangeCountryNumber: MaskInputProps['onChangeText'] = (formatted) => {
    onChange(true)({ ...value, number: formatted });
  };

  useEffect(() => {
    _setIsOpened(isOpened);
  }, [isOpened]);

  return (
    <View>
      <View style={styles.wrapper}>
        <TouchableOpacity
          activeOpacity={OPACITY.ACTIVE}
          style={styles.countryCode}
          onPress={() => setIsOpened(!isOpened)}>
          <Typography type="footnote">{currentCode?.code}</Typography>

          <Animated.View style={[{ transform: [{ rotate }] }]}>
            <ArrowIcon color={palette.text.default} />
          </Animated.View>
        </TouchableOpacity>
        <View style={styles.inputWrapper}>
          <Input
            {...rest}
            style={styles.input}
            value={value?.number || ''}
            onChangeText={onChangeCountryNumber}
            placeholder={currentCode?.placeholder}
            placeholderTextColor={palette.text.hints}
            mask={currentCode?.mask}
            keyboardType="phone-pad"
          />
          <Text style={styles.error}>{error}</Text>
        </View>
      </View>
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
                activeOpacity={OPACITY.ACTIVE}
                style={styles.touchable}
                onPress={onChangeCountryCode(id)}>
                <Typography type="bodySmall">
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
