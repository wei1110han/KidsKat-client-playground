import { Child } from '@/bus/child';
import { Container, Typography } from '@/components/base';
import { ShortChildCard } from '@/components/cards';
import { ActionSheetLayout } from '@/components/layouts';
import { useMemo, useState } from 'react';
import { ScrollView } from 'react-native';
import { CountCard } from '../CountCard';
import { EVENT_COLORS, Event } from '@/bus/event';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { FamilyDetailModal } from '@/components/modals/FamilyDetailModal';

interface Props {
  visible: boolean;
  onClose: () => void;

  children: Child.Item[];
  type: Event.Types;
}

interface ChildrenGroup {
  coming: Child.Item[];
  notComing: Child.Item[];
}

export const UnknownChildrenModal = ({ children, type, ...rest }: Props) => {
  const [familyId, setFamilyId] = useState(0);

  const { known, unknown } = useMemo(() => {
    const unknown: ChildrenGroup = {
      coming: [],
      notComing: [],
    };
    const known: ChildrenGroup = {
      coming: [],
      notComing: [],
    };

    children.forEach(item => {
      const key = item.status === 'COMING' ? 'coming' : 'notComing';

      (item.isFriend ? known : unknown)[key].push(item);
    });

    return {
      unknown,
      known,
    };
  }, [children]);

  return (
    <ActionSheetLayout {...rest} title="">
      <Container>
        <Typography type="subHeadlineSemiBold">Who else is coming:</Typography>
      </Container>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Container style={styles.content}>
          {known.coming.map(child => (
            <ShortChildCard
              key={child.id}
              child={child}
              isActive
              onPress={() => setFamilyId(child.familyId || 0)}
            />
          ))}
          {!!unknown.coming.length && (
            <CountCard
              textColor="white"
              color={EVENT_COLORS[type]}
              number={unknown.coming.length}
              title="Unknown"
            />
          )}

          {type === 'INVITE' &&
            known.notComing.map(child => (
              <ShortChildCard
                key={child.id}
                child={child}
                isActive={false}
                onPress={() => setFamilyId(child.familyId || 0)}
              />
            ))}
          {type === 'INVITE' && !!unknown.notComing.length && (
            <CountCard
              textColor="white"
              color={palette.text.disabled}
              number={unknown.notComing.length}
              title="Unknown"
            />
          )}
        </Container>
      </ScrollView>

      <FamilyDetailModal
        id={familyId}
        onClose={() => setFamilyId(0)}
        visible={!!familyId}
      />
    </ActionSheetLayout>
  );
};
