import { Child } from '@/bus/child';
import { ActionSheetLayout, Container, Typography } from '@/components';
import { Slider } from './components';
import { View } from 'react-native';
import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';
import EditIcon from '@/assets/icons/edit.svg';
import { useScroll } from '@/screens/calendar/CalendarScreen/hooks';

interface Props {
  child: Child.Item | null;
  onClose: () => void;
  visible: boolean;
}

export const CalendarModal = ({ child, onClose, visible }: Props) => {
  const scroll = useScroll();

  return (
    <ActionSheetLayout
      onClose={onClose}
      visible={visible}
      title={`Events with ${child?.name}`}>
      {visible && <Slider scroll={scroll} />}

      <Container style={styles.footer}>
        <EditIcon color={palette.text.default} />
        <Typography type="footnote">Event hosted by you</Typography>
      </Container>
    </ActionSheetLayout>
  );
};
