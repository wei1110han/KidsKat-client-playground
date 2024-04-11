import { Container } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { ActionSheetLayout } from '@/components/layouts';
import NativePicker from '@react-native-community/datetimepicker';
import { useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';

import moment, { Moment } from 'moment-timezone';
import { addTimezone } from '@/helpers';
import { useSelector } from 'react-redux';
import { refreshSelectors } from '@/bus/refresh';
import { isIosStorekit2 } from 'react-native-iap';
import { useDebounce } from '@/hooks';

interface Props {
  isOpened: boolean;
  onClose: () => void;
  value: Date;
  onChange: (value: Date) => void;
}

const isIOS = Platform.OS === 'ios';

export const Picker = ({ isOpened, onClose, value, onChange }: Props) => {
  const [selectedValue, setSelectedValue] = useState(value);

  const today = useSelector(refreshSelectors.getDate);

  const minDate = useMemo(() => {
    return moment(`${today}T00:00:00Z`)
      .add(-new Date().getTimezoneOffset(), 'minutes')
      .toDate();
  }, [today]);

  const args = useMemo(
    () => ({ minDate, value, selectedValue, today }),
    [minDate, value, selectedValue, today],
  );

  const debounced = useDebounce(args);

  return useMemo(
    () => {
      const { minDate, value, selectedValue } = isIOS ? args : debounced;

      return isIOS ? (
        <ActionSheetLayout visible={isOpened} title="" onClose={onClose}>
          <Container gap="small" style={styles.content}>
            <NativePicker
              onChange={(e, date) => {
                if (date) {
                  setSelectedValue(date);
                }
              }}
              value={selectedValue}
              mode="date"
              display="inline"
              locale="en"
              accentColor={palette.colors.blue}
              textColor={palette.text.default}
              minimumDate={addTimezone(minDate)}
              themeVariant="light"
              timeZoneName="UTC"
            />

            <PrimaryButton
              rightIcon={props => (
                <CheckMarkIcon {...props} height={12} width={12} />
              )}
              onPress={() => {
                onChange(selectedValue);
                onClose();
              }}>
              Save
            </PrimaryButton>
          </Container>
        </ActionSheetLayout>
      ) : (
        isOpened && (
          <NativePicker
            onChange={(e, date) => {
              if (date) {
                onChange(date);
              }
              onClose();
            }}
            locale="en"
            value={value}
            mode="date"
            display="inline"
            minimumDate={addTimezone(minDate)}
            timeZoneName="UTC"
          />
        )
      );
    },
    isIOS ? [args, isOpened] : [debounced, isOpened],
  );
};
