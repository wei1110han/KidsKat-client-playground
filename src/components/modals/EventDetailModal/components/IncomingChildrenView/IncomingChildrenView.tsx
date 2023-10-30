import { Child } from '@/bus/child';
import { Event } from '@/bus/event';
import { familySelectors } from '@/bus/family';
import { ShortChildCard } from '@/components/cards';
import { useMemo } from 'react';
import { ScrollView, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import { styles } from './styles';
import { CountCard } from './components';
import palette from '@/themes/palettes/light.palette';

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
  const { my, known, notReply, unknown } = useMemo(() => {
    const my: Child.Item[] = [];
    const notReply: Child.Item[] = [];
    const unknown: Child.Item[] = [];
    const known: Child.Item[] = [];

    // return detail.guestKids.filter(() => {})

    detail.guestKids?.forEach(item => {
      if (item.familyId === family?.id) {
        return my.push(item);
      }

      if (item.status === 'NO_REPLY') {
        return notReply.push(item);
      }

      if (item.status === 'COMING' && item.isFriend) {
        return known.push(item);
      }

      unknown.push(item);
    });

    return {
      my,
      unknown,
      known,
      notReply,
    };
  }, [detail, family]);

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
          onPress={() => onSelectChild(child)}
        />
      ))}
      {!known.length || !unknown.length || !notReply.length || (
        <View style={styles.divider} />
      )}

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

      {!!notReply.length && (
        <CountCard
          color={palette.text.disabled}
          number={notReply.length}
          title="Not reply"
        />
      )}
    </ScrollView>
  );
};
