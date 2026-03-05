import { ActionSheetLayout } from '@/components/layouts';
import { Platform, TouchableOpacity, View } from 'react-native';

import NativePicker from '@react-native-community/datetimepicker';
import palette from '@/themes/palettes/light.palette';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import { PrimaryButton } from '@/components/buttons';
import { useMemo, useState } from 'react';
import { Container, Typography } from '@/components/base';
import { styles } from './styles';
import moment from 'moment-timezone';
import { useSelector } from 'react-redux';
import { refreshSelectors } from '@/bus/refresh';
import { showToast } from '@/helpers';
import { useModalState } from '@/hooks';
import { OPACITY } from '@/constants';

interface Props {
  date: Date;
  onChange: (date: Date) => void;

  onClose: () => void;

  isStartDate?: boolean;
  type?: 'date' | 'dateTime';
}

const isAndroid = Platform.OS === 'android';

const INITIAL_PICKER_STATE = {
  date: false,
  time: false,
};

export const PickerModal = ({
  date,
  onChange,
  onClose,
  isStartDate,
  type = 'dateTime',
}: Props) => {
  const [selectedDate, setSelectedDate] = useState(date);

  const [pickerState, setPickerState] = useModalState({
    defaultValue: INITIAL_PICKER_STATE,
    close: () => INITIAL_PICKER_STATE,
  });

  const today = useSelector(refreshSelectors.getDate);

  const minDate = useMemo(() => {
    return isStartDate ? undefined : moment().toDate();
  }, [today, isStartDate]);

  const renderAndroid = useMemo(
    () =>
      (pickerState.date || pickerState.time) && (
        <NativePicker
          value={selectedDate}
          mode={pickerState.date ? 'date' : 'time'}
          locale="en"
          accentColor={palette.colors.blue}
          textColor={palette.text.default}
          minimumDate={minDate}
          themeVariant="light"
          display="inline"
          minuteInterval={5}
          onChange={(e, date) => {
            if (date) {
              if (isStartDate) {
                setTimeout(() => setSelectedDate(date), 50);
              } else if (moment(date).isBefore(minDate)) {
                showToast({
                  type: 'error',
                  props: {
                    icon: 'excited_face',
                  },
                  title: 'Please choose a future end time.',
                });
              } else {
                setTimeout(() => setSelectedDate(date), 50);
              }
            }

            setPickerState({
              date: false,
              time: false,
            });
          }}
        />
      ),
    [selectedDate, minDate, pickerState],
  );

  if (isAndroid) {
    return (
      <ActionSheetLayout isLastInStack visible onClose={onClose} title="">
        <Container gap="small">
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.button, styles.date]}
              activeOpacity={OPACITY.ACTIVE}
              onPress={() =>
                setPickerState((prev) => ({ ...prev, date: true }))
              }>
              <Typography type="button">
                {moment(selectedDate).format('YYYY, ddd DD/MM')}
              </Typography>
            </TouchableOpacity>

            {type !== 'date' && (
              <TouchableOpacity
                style={styles.button}
                activeOpacity={OPACITY.ACTIVE}
                onPress={() =>
                  setPickerState((prev) => ({ ...prev, time: true }))
                }>
                <Typography type="button">
                  {moment(selectedDate).format('hh:mm a')}
                </Typography>
              </TouchableOpacity>
            )}
          </View>
          {renderAndroid}

          <PrimaryButton
            rightIcon={(props) => (
              <CheckMarkIcon {...props} height={12} width={12} />
            )}
            onPress={() => {
              onChange(selectedDate);
              onClose();
            }}>
            Save
          </PrimaryButton>
        </Container>
      </ActionSheetLayout>
    );
  }

  return (
    <ActionSheetLayout isLastInStack visible onClose={onClose} title="">
      <NativePicker
        value={selectedDate}
        mode={type === 'date' ? 'date' : 'datetime'}
        locale="en"
        display="inline"
        style={styles.calendar}
        accentColor={palette.colors.blue}
        textColor={palette.text.default}
        onChange={(_, date) => date && setSelectedDate(date)}
        minimumDate={minDate}
        minuteInterval={5}
        themeVariant="light"
      />

      <Container gap="small">
        <PrimaryButton
          rightIcon={(props) => (
            <CheckMarkIcon {...props} height={12} width={12} />
          )}
          onPress={() => {
            onChange(selectedDate);
            onClose();
          }}>
          Save
        </PrimaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
