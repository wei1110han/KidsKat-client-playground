import { Child } from '@/bus/child';
import { Container, Typography } from '@/components/base';
import { ShortChildCard } from '@/components/cards';
import { ActionSheetLayout } from '@/components/layouts';
import { useMemo } from 'react';
import { ScrollView } from 'react-native';
import { CountCard } from '../CountCard';
import { EVENT_COLORS, Event } from '@/bus/event';
import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { FamilyDetailModal } from '@/components/modals/FamilyDetailModal';
import { useModalState } from '@/hooks';
import { UNKNOWN } from '@/constants';

interface Props {
  visible: boolean;
  onClose: () => void;

  children: Child.Item[];
  emails: Event.ItemEmail[];
  type: Event.Types;
}

interface ChildrenGroup {
  coming: Child.Item[];
  notComing: Child.Item[];
}

interface EmailsGroup {
  coming: number;
  notComing: number;
}

export const UnknownChildrenModal = ({
  children,
  type,
  emails,
  ...rest
}: Props) => {
  const [familyId, setFamilyId] = useModalState<number>({
    defaultValue: 0,
    close: () => 0,
  });

  const { known, unknown, emailsObject } = useMemo(() => {
    const unknown: ChildrenGroup = {
      coming: [],
      notComing: [],
    };
    const known: ChildrenGroup = {
      coming: [],
      notComing: [],
    };

    const emailsObject: EmailsGroup = {
      coming: 0,
      notComing: 0,
    };

    (children ?? []).forEach((item) => {
      const key = item.status === 'COMING' ? 'coming' : 'notComing';

      (item.isFriend ? known : unknown)[key].push(item);
    });

    [...(emails ?? [])].forEach(({ status }) => {
      if (status === 'ACCEPTED') {
        return (emailsObject.coming += 1);
      }

      emailsObject.notComing += 1;
    });

    return {
      unknown,
      known,
      emailsObject,
    };
  }, [children, emails]);

  const comingAmount = unknown.coming.length + emailsObject.coming;
  const notComingAmount = unknown.notComing.length + emailsObject.notComing;

  return (
    <ActionSheetLayout {...rest} title="">
      <Container>
        <Typography type="subHeadlineSemiBold">Who else is coming:</Typography>
      </Container>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        <Container style={styles.content}>
          {known.coming.map((child) => (
            <ShortChildCard
              key={child.id}
              child={child}
              isActive
              onPress={() => setFamilyId(child.familyId || 0)}
            />
          ))}
          {!!comingAmount && (
            <CountCard
              textColor="white"
              color={EVENT_COLORS[type]}
              number={comingAmount}
              title={UNKNOWN}
            />
          )}

          {type === 'INVITE' &&
            known.notComing.map((child) => (
              <ShortChildCard
                key={child.id}
                child={child}
                isActive={false}
                onPress={() => setFamilyId(child.familyId || 0)}
              />
            ))}
          {type === 'INVITE' && !!notComingAmount && (
            <CountCard
              textColor="white"
              color={palette.text.disabled}
              number={notComingAmount}
              title={UNKNOWN}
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
