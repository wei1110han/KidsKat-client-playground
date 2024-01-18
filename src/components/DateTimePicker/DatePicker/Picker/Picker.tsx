import { Container } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { ActionSheetLayout } from '@/components/layouts';
import NativePicker from '@react-native-community/datetimepicker';
import { useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';

import { Moment } from 'moment';
import { addTimezone } from '@/helpers';

interface Props {
  isOpened: boolean;
  onClose: () => void;
  value: Moment;
  onChange: (value: Date) => void;
}

export const Picker = ({ isOpened, onClose, value, onChange }: Props) => {
  const [selectedValue, setSelectedValue] = useState(
    new Date(addTimezone(value.toDate())),
  );

  useEffect(() => {
    setSelectedValue(addTimezone(value.toDate()));
  }, [value]);

  const minDate = useMemo(() => {
    return new Date();
  }, []);

  return Platform.OS === 'ios' ? (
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
          minimumDate={minDate}
          themeVariant="light"
          timeZoneName={Intl.DateTimeFormat().resolvedOptions().timeZone}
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
        value={value.toDate()}
        // value={value}
        mode="date"
        display="inline"
        minimumDate={new Date()}
      />
    )
  );
};
