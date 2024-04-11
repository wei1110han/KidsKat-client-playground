import { Container } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { ActionSheetLayout } from '@/components/layouts';
import NativePicker from '@react-native-community/datetimepicker';
import { useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import moment from 'moment';
import { addTimezone, removeTimezone } from '@/helpers';
import { useSelector } from 'react-redux';
import { refreshSelectors } from '@/bus/refresh';
import { useDebounce } from '@/hooks';

interface Props {
  isOpened: boolean;
  onClose: () => void;
  value: Date;
  onChange: (value: Date) => void;
  date: Date;
}

const getMinTime = () => {
  const time = moment().format('HH:mm:ss');

  return new Date(`${moment().format('YYYY-MM-DD')}T${time}Z`);
};

const isIOS = Platform.OS === 'ios';

export const Picker = ({ isOpened, onClose, value, onChange, date }: Props) => {
  const [selectedValue, setSelectedValue] = useState(value);
  const [minimumDate, setMinimumDate] = useState(getMinTime());
  const today = useSelector(refreshSelectors.getDate);

  const args = useMemo(
    () => ({ date, selectedValue, minimumDate, today }),
    [date, selectedValue, minimumDate, today],
  );

  const debounced = useDebounce(args);

  useEffect(() => {
    setSelectedValue(new Date(value));
  }, [value]);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;

    if (isOpened) {
      interval = setInterval(() => {
        setMinimumDate(getMinTime());
      }, 60000);
    }

    return () => {
      if (interval && !isOpened) {
        clearInterval(interval);
      }
    };
  }, [isOpened]);

  const render = useMemo(
    () => {
      const { date, selectedValue, minimumDate, today } = isIOS
        ? args
        : debounced;

      return isIOS ? (
        <ActionSheetLayout visible={isOpened} title="" onClose={onClose}>
          <Container gap="small">
            <NativePicker
              onChange={(_, date) => {
                if (date) {
                  setSelectedValue(date);
                }
              }}
              value={value}
              mode="time"
              display="spinner"
              themeVariant="light"
              locale="en"
              timeZoneName="UTC"
              minimumDate={
                today === date.toISOString().split('T')[0]
                  ? minimumDate
                  : undefined
              }
            />

            <PrimaryButton
              rightIcon={props => (
                <CheckMarkIcon {...props} height={12} width={12} />
              )}
              onPress={() => {
                onChange(
                  moment(selectedValue).isBefore(minimumDate)
                    ? minimumDate
                    : selectedValue,
                );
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
                onChange(
                  moment(date).isBefore(minimumDate) ? minimumDate : date,
                );
              }

              onClose();
            }}
            value={value}
            mode="time"
            display="spinner"
            locale="en"
            timeZoneName="UTC"
            themeVariant="light"
            minimumDate={
              today === date.toISOString().split('T')[0]
                ? minimumDate
                : undefined
            }
          />
        )
      );
    },
    isIOS ? [args, isOpened] : [debounced, isOpened],
  );

  return render;
};
