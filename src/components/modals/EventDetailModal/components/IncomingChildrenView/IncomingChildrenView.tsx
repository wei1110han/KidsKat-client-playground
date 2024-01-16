import { Child } from '@/bus/child';
import { Event } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { ShortChildCard } from '@/components/cards';
import { useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import { useSelector } from 'react-redux';
import { styles } from './styles';
import { CountCard } from './components';
import palette from '@/themes/palettes/light.palette';
import moment from 'moment-timezone';

interface Props {
  detail: Event.Detail;

  onSelectChild: (child: Child.Item) => void;
  selectedChildren: Child.Item[];
}

export const IncomingChildrenView = ({
  detail,
  onSelectChild,
  selectedChildren,
}: Props) => {
  const family = useSelector(familySelectors.getMyDetail);
  const { my, known, unknown } = useMemo(() => {
    const my: Child.Item[] = [];
    const unknown: Child.Item[] = [];
    const known: Child.Item[] = [];

    detail.guestKids?.forEach(item => {
      if (item.familyId === family?.id) {
        return my.push(item);
      }

      if (item.status === 'COMING' && item.isFriend) {
        return known.push(item);
      }

      if (item.status === 'COMING') {
        unknown.push(item);
      }
    });

    return {
      my,
      unknown,
      known,
    };
  }, [detail, family]);

  const isInPast = useMemo(
    () => moment(new Date(detail.startDate)).isBefore(),
    [detail],
  );

  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      horizontal
      contentContainerStyle={styles.container}
      style={styles.wrapper}>
      {my.map(child => (
        <ShortChildCard
          key={child.id}
          child={child}
          isActive={selectedChildren.some(({ id }) => id === child.id)}
          onPress={isInPast ? undefined : () => onSelectChild(child)}
        />
      ))}
      {(!!known.length || !!unknown.length) && <View style={styles.divider} />}

      {known.map(child => (
        <ShortChildCard key={child.id} child={child} isActive />
      ))}
      {!!unknown.length && (
        <CountCard
          color={palette.background.dark}
          number={unknown.length}
          title="Unknown"
        />
      )}
    </ScrollView>
  );
};
