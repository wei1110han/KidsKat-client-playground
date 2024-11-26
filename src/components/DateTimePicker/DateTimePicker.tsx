import { Text, View } from 'react-native';

import { styles } from './styles';
import { Picker } from './Picker';
import { Typography } from '../base';
import moment from 'moment-timezone';

interface Props {
  value: {
    endDate: Date;
    startDate: Date;
  };
  error?: string;
  onChange: (value: Props['value']) => void;
}

export const DateTimePicker = ({ value, onChange, error }: Props) => {
  const onChangeStartDate = (startDate: Date) => {
    const isNotAllowed = moment(startDate).isAfter(value.endDate);

    if (isNotAllowed) {
      return onChange({
        startDate,
        endDate: moment(startDate).add(2, 'hour').toDate(),
      });
    }

    onChange({
      ...value,
      startDate,
    });
  };

  const onChangeEndDate = (endDate: Date) => {
    const isNotAllowed = moment(endDate).isBefore(value.startDate);

    const isNotNewStartDateAllowed = moment(endDate)
      .add(-2, 'hours')
      .isBefore(moment());

    if (isNotAllowed) {
      if (!isNotNewStartDateAllowed) {
        return onChange({
          endDate,
          startDate: moment(endDate).add(-2, 'hours').toDate(),
        });
      }

      return onChange({
        endDate,
        startDate: moment().toDate(),
      });
    }

    onChange({
      ...value,
      endDate,
    });
  };

  return (
    <View>
      <View style={styles.wrapper}>
        <Picker
          isStartDate
          onChange={onChangeStartDate}
          value={value.startDate}
        />
        <Typography>-</Typography>
        <Picker onChange={onChangeEndDate} value={value.endDate} />
      </View>

      {<Text style={styles.error}>{error}</Text>}
    </View>
  );
};
