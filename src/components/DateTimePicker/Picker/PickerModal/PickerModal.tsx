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

interface Props {
  date: Date;
  onChange: (date: Date) => void;

  onClose: () => void;
}

export const PickerModal = ({ date, onChange, onClose }: Props) => {
  const [selectedDate, setSelectedDate] = useState(date);

  const [pickerState, setPickerState] = useState({
    date: false,
    time: false,
  });

  const today = useSelector(refreshSelectors.getDate);

  const minDate = useMemo(() => {
    return moment().toDate();
  }, [today]);

  // const renderAndroidPicker = useMemo(() => {
  //   if(!pickerState.date && !pickerState.time) {
  //     return <></>
  //   }

  //   return             <NativePicker
  //   value={date}
  //   mode={pickerState.date ? 'date' : 'time'}
  //   locale="en"
  //   accentColor={palette.colors.blue}
  //   textColor={palette.text.default}
  //   minimumDate={minDate}
  //   themeVariant="light"
  //   display="inline"
  //   onChange={(e, date) => {
  //     if (date) {
  //       setSelectedDate(date);
  //     }

  //     setPickerState({
  //       date: false,
  //       time: false,
  //     });
  //   }}
  // />

  // }, [pickerState])

  if (Platform.OS === 'android') {
    return (
      <ActionSheetLayout visible onClose={onClose} title="">
        <Container gap="small">
          <View style={styles.row}>
            <TouchableOpacity
              style={[styles.button, styles.date]}
              activeOpacity={0.6}
              onPress={() => setPickerState(prev => ({ ...prev, date: true }))}>
              <Typography type="button">
                {moment(selectedDate).format('YYYY, ddd DD/MM')}
              </Typography>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.button}
              activeOpacity={0.6}
              onPress={() => setPickerState(prev => ({ ...prev, time: true }))}>
              <Typography type="button">
                {moment(selectedDate).format('hh:mm a')}
              </Typography>
            </TouchableOpacity>
          </View>

          {(pickerState.date || pickerState.time) && (
            <NativePicker
              value={selectedDate}
              mode={pickerState.date ? 'date' : 'time'}
              locale="en"
              accentColor={palette.colors.blue}
              textColor={palette.text.default}
              minimumDate={minDate}
              themeVariant="light"
              display="inline"
              onChange={(e, date) => {
                if (date) {
                  setSelectedDate(date);
                }

                setPickerState({
                  date: false,
                  time: false,
                });
              }}
            />
          )}

          <PrimaryButton
            rightIcon={props => (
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
    <ActionSheetLayout visible onClose={onClose} title="">
      <NativePicker
        value={selectedDate}
        mode="datetime"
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
          rightIcon={props => (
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
