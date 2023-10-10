import { Event } from '@/bus/event';
import { TouchableOpacity } from 'react-native';
import { getStyles } from './styles';

import EditIcon from '@/assets/icons/edit.svg';
import palette from '@/themes/palettes/light.palette';

interface Props {
  event: Event.Item;
  isMine: boolean;
}

export const EventCalendarCard = ({ event, isMine }: Props) => {
  const styles = getStyles(event);

  return (
    <TouchableOpacity activeOpacity={0.6} style={styles.wrapper}>
      {isMine && <EditIcon height={12} width={12} color={palette.text.white} />}
    </TouchableOpacity>
  );
};
