import { Container } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { ActionSheetLayout } from '@/components/layouts';
import NativePicker from '@react-native-community/datetimepicker';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import { addTimezone, removeTimezone } from '@/helpers';

interface Props {
  isOpened: boolean;
  onClose: () => void;
  value: Date;
  onChange: (value: Date) => void;

  maximumDate?: Date;
  minimumDate?: Date;
}

export const Picker = ({
  isOpened,
  onClose,
  value,
  onChange,
  maximumDate,
  minimumDate,
}: Props) => {
  const [selectedValue, setSelectedValue] = useState(value);

  useEffect(() => {
    setSelectedValue(new Date(value));
  }, [value]);

  return Platform.OS === 'ios' ? (
    <ActionSheetLayout visible={isOpened} title="" onClose={onClose}>
      <Container gap="small">
        <NativePicker
          onChange={(e, date) => {
            if (date) {
              setSelectedValue(date);
            }
          }}
          value={value}
          mode="time"
          display="spinner"
          maximumDate={removeTimezone(
            new Date(`${value.toISOString().split('T')[0]}T23:59:59Z`),
          )}
          minimumDate={minimumDate}
          themeVariant="light"
          locale="en"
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
        value={value}
        mode="time"
        display="spinner"
        maximumDate={maximumDate}
        minimumDate={minimumDate}
        locale="en"
      />
    )
  );
};
