import { Text, View } from 'react-native';

import MinusIcon from '@/assets/icons/minus.svg';
import palette from '@/themes/palettes/light.palette';
import { TimePicker } from './TimePicker';
import { styles } from './styles';
import { DatePicker } from './DatePicker';
import moment from 'moment';
import { Picker } from './Picker';
import { Typography } from '../base';

interface Props {
  value: {
    endDate: Date;
    startDate: Date;
  };
  error?: string;
  onChange: (value: Props['value']) => void;
}

const makeDate = (time: string) => `2023-12-13T${time}`;

export const DateTimePicker = ({ value, onChange, error }: Props) => {
  // const onChangeEndTime = (endTime: string) => {
  //   const getStartTime = () => {
  //     if (moment(makeDate(value.startTime)).diff(makeDate(endTime)) > 0) {
  //       const startTime = moment(makeDate(endTime))
  //         .add(-2, 'hour')
  //         .format('HH:mm:ss');

  //       const startHrs = startTime.split(':')[0];
  //       const endHrs = endTime.split(':')[0];

  //       if (endHrs === '00' && endHrs !== startHrs) {
  //         return '00:00:00';
  //       }

  //       if (+endHrs - +startHrs < 0) {
  //         return '00:00:0';
  //       }

  //       return startTime;
  //     }

  //     return value.startTime;
  //   };

  //   onChange({ ...value, startTime: getStartTime(), endTime });
  // };

  // const onChangeStartTime = (startTime: string) => {
  //   const getEndTime = () => {
  //     if (moment(makeDate(startTime)).diff(makeDate(value.endTime)) > 0) {
  //       const endTime = moment(makeDate(startTime))
  //         .add(2, 'hour')
  //         .format('HH:mm:ss');

  //       const startHrs = startTime.split(':')[0];
  //       const endHrs = endTime.split(':')[0];

  //       if (endHrs === '00' && endHrs !== startHrs) {
  //         return '23:59:59';
  //       }

  //       if (+endHrs - +startHrs < 0) {
  //         return '23:59:59';
  //       }

  //       return endTime;
  //     }

  //     return value.endTime;
  //   };

  //   onChange({ ...value, endTime: getEndTime(), startTime });
  // };

  return (
    <View>
      <View style={styles.wrapper}>
        <Picker onChange={() => {}} value={value.startDate} />
        {/* <Typography>-</Typography> */}
        <Picker onChange={() => {}} value={value.endDate} />

        {/* <TimePicker
            date={value.date}
            error={error}
            value={value.startTime}
            onChange={onChangeStartTime}
          />
          <MinusIcon color={palette.text.default} />
          <TimePicker
            date={value.date}
            error={error}
            value={value.endTime}
            onChange={onChangeEndTime}
          /> */}

        {/* <DatePicker
          error={error}
          onChange={date => onChange({ ...value, date })}
          value={value.date}
        /> */}
      </View>

      {<Text style={styles.error}>{error}</Text>}
    </View>
  );
};
