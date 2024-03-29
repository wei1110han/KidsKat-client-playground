import { ActionSheetLayout } from '@/components/layouts';
import { useData } from './useData';
import { Container, Typography } from '@/components/base';
import { EventCard, ShortChildCard } from '@/components/cards';
import { FlatList, ScrollView, View } from 'react-native';
import { useMemo, useState } from 'react';
import { styles } from './styles';
import { IncomingChildrenView, NoteAccordion } from './components';
import { PrimaryButton, SecondaryButton } from '@/components/buttons';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import EditIcon from '@/assets/icons/edit.svg';
import CloseIcon from '@/assets/icons/close.svg';
import { CancelEventModal } from '../CancelEventModal';
import { EventFormModal } from '../EventFormModal';
import { getEventDate, getNewArr, groupKidsByFamily } from '@/helpers';
import { EventHostsModal } from '../EventHostsModal';
import moment from 'moment-timezone';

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
    isUpdated,
    setId,
  } = useData({ id, onClose });

  const kids = useMemo(() => {
    if (!detail || !detail?.hostKids) return [];

    return [
      ...(groupKidsByFamily(detail.guestKids || []).map(child => ({
        ...child,
        isAccepted: child.status === 'COMING',
      })) || []),
    ];
  }, [detail]);

  const date = useMemo(() => getEventDate(detail), [detail]);

  const isCanEdited = useMemo(() => {
    if (!detail) return null;

    return !moment(new Date(detail.startDate)).isBefore();
  }, [detail]);

  return (
    <ActionSheetLayout
      isLoading={isLoading}
      title=""
      onClose={onClose}
      visible={visible}>
      <Container gap="small" style={styles.wrapper}>
        {detail && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <EventCard
              event={detail}
              onExpandHosts={() => setModalType('hosts')}
              viewed={isMine || detail?.viewed}
            />

            <View style={styles.children}>
              <Typography type="subHeadlineSemiBold">
                {isMine ? 'Who’s coming:' : 'Select who’s coming:'}
              </Typography>
              {isMine ? (
                <FlatList
                  style={styles.list}
                  contentContainerStyle={styles.listContainer}
                  data={kids}
                  horizontal
                  showsHorizontalScrollIndicator={false}
                  keyExtractor={({ id }) => `${id}`}
                  renderItem={({ item }) => (
                    <ShortChildCard isActive={item.isAccepted} child={item} />
                  )}
                />
              ) : (
                <IncomingChildrenView
                  detail={detail}
                  onSelectChild={child =>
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

            {!!detail.note && <NoteAccordion>{detail.note}</NoteAccordion>}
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
                  disabled={!isCanEdited || !isUpdated}
                  rightIcon={props => (
                    <CheckMarkIcon {...props} height={15} width={15} />
                  )}
                  onPress={onAccept}>
                  Save
                </PrimaryButton>
              )}
            </View>
          </ScrollView>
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
        onClose={id => {
          setId(id);
          setModalType('');
        }}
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
