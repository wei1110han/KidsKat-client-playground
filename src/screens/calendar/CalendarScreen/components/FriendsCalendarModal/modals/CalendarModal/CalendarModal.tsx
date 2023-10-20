import { Child } from '@/bus/child';
import {
  ActionSheetLayout,
  Calendar,
  Container,
  Typography,
} from '@/components';

import { styles } from './styles';
import palette from '@/themes/palettes/light.palette';
import EditIcon from '@/assets/icons/edit.svg';
import { useScroll } from '@/hooks';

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
      {visible && (
        <Calendar
          onOpenFullSchedule={() => {}}
          style={styles.wrapper}
          subtrahend={276}
          scroll={scroll}
        />
      )}

      <Container style={styles.footer}>
        <EditIcon color={palette.text.default} />
        <Typography type="footnote">Event hosted by you</Typography>
      </Container>
    </ActionSheetLayout>
  );
};
