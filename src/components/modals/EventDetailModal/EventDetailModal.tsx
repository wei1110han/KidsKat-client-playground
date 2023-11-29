import { ActionSheetLayout } from '@/components/layouts';
import { useData } from './useData';
import { Container, Typography } from '@/components/base';
import { EventCard, ShortChildCard } from '@/components/cards';
import { FlatList, View } from 'react-native';
import { useMemo, useState } from 'react';
import { styles } from './styles';
import { IncomingChildrenView, NoteAccordion } from './components';
import { PrimaryButton, SecondaryButton } from '@/components/buttons';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import EditIcon from '@/assets/icons/edit.svg';
import CloseIcon from '@/assets/icons/close.svg';
import { ConfirmModal } from '../ConfirmModal';
import { CancelEventModal } from '../CancelEventModal';
import { EventFormModal } from '../EventFormModal';
import { getEventDate, getNewArr } from '@/helpers';
import { EventHostsModal } from '../EventHostsModal';
import { isPast } from 'date-fns';

interface Props {
  visible: boolean;
  onClose: () => void;

  id: number;
}

type ModalTypes = 'cancel' | 'form' | 'hosts';

export const EventDetailModal = ({ onClose, visible, id }: Props) => {
  const [modalType, setModalType] = useState<ModalTypes | ''>('');
  const {
    isLoading,
    detail,
    isMine,
    selectedChildren,
    onAccept,
    setSelectedChildren,
  } = useData({ id, onClose });

  const kids = useMemo(() => {
    if (!detail || !detail?.hostKids) return [];

    return [
      ...(detail.hostKids?.map(child => ({ ...child, isAccepted: true })) ||
        []),
      ...(detail.guestKids?.map(child => ({
        ...child,
        isAccepted: child.status === 'COMING',
      })) || []),
    ];
  }, [detail]);

  const date = useMemo(() => getEventDate(detail), [detail]);

  const isCanEdited = useMemo(() => {
    if (!detail) return null;

    return !isPast(new Date(detail.startDate));
  }, [detail]);

  return (
    <ActionSheetLayout
      isLoading={isLoading}
      title=""
      onClose={onClose}
      visible={visible}>
      <Container gap="small" style={styles.wrapper}>
        {detail && (
          <>
            <EventCard
              event={detail}
              onExpandHosts={() => setModalType('hosts')}
              isNotReacted={!isMine && detail?.isNotReacted}
            />

            <View style={styles.children}>
              <Typography type="subHeadlineSemiBold">Who’s coming?</Typography>
              {isMine ? (
                <FlatList
                  style={styles.list}
                  contentContainerStyle={styles.listContainer}
                  data={kids}
                  horizontal
                  keyExtractor={({ id }) => `${id}`}
                  renderItem={({ item }) => (
                    <ShortChildCard isActive={item.isAccepted} child={item} />
                  )}
                />
              ) : (
                <IncomingChildrenView
                  detail={detail}
                  onSelectChild={child =>
                    detail?.isNotReacted &&
                    setSelectedChildren(
                      getNewArr({
                        entities: selectedChildren,
                        entity: child,
                        key: 'id',
                      }),
                    )
                  }
                  selectedChildren={selectedChildren}
                />
              )}
            </View>

            <NoteAccordion>{detail.note}</NoteAccordion>
            <View style={styles.footer}>
              {isMine ? (
                <View style={styles.buttons}>
                  <SecondaryButton
                    disabled={!isCanEdited}
                    rightIcon={EditIcon}
                    onPress={() => setModalType('form')}
                    wrapperStyle={styles.button}>
                    Edit
                  </SecondaryButton>
                  <SecondaryButton
                    disabled={!isCanEdited}
                    rightIcon={props => (
                      <CloseIcon {...props} height={12} width={12} />
                    )}
                    onPress={() => setModalType('cancel')}
                    wrapperStyle={styles.button}>
                    Cancel event
                  </SecondaryButton>
                </View>
              ) : (
                <PrimaryButton
                  disabled={!isCanEdited || !detail?.isNotReacted}
                  rightIcon={props => (
                    <CheckMarkIcon {...props} height={15} width={15} />
                  )}
                  onPress={onAccept}>
                  Save
                </PrimaryButton>
              )}
            </View>
          </>
        )}
      </Container>

      <CancelEventModal
        visible={modalType === 'cancel'}
        onClose={() => setModalType('')}
        id={id}
        date={date}
        type={detail?.type}
        onGlobalClose={onClose}
      />

      <EventFormModal
        visible={modalType === 'form'}
        onClose={() => setModalType('')}
        id={id}
      />

      <EventHostsModal
        visible={modalType === 'hosts'}
        onClose={() => setModalType('')}
        kids={detail?.hostKids || []}
      />
    </ActionSheetLayout>
  );
};
