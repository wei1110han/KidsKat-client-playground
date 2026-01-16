import { ActionSheetLayout } from '@/components/layouts';
import { useData } from './useData';
import { Container, Typography } from '@/components/base';
import { ShortChildCard } from '@/components/cards';
import { FlatList, ScrollView, View } from 'react-native';
import { useMemo } from 'react';
import { styles } from './styles';
import {
  Emails,
  EventDetailCard,
  IncomingChildrenView,
  LocationModal,
  NoteField,
} from './components';
import { PrimaryButton, SecondaryButton } from '@/components/buttons';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import EditIcon from '@/assets/icons/edit.svg';
import OffIcon from '@/assets/icons/off.svg';
import DuplicateIcon from '@/assets/icons/copy-from.svg';
import NoteIcon from '@/assets/icons/note.svg';
import MeatballsIcon from '@/assets/icons/meatballs.svg';

import { EventFormModal } from '../EventFormModal';
import { getNewArr } from '@/helpers';
import { EventHostsModal } from '../EventHostsModal';
import palette from '@/themes/palettes/light.palette';
import { EventActionsModal } from '../EventActionsModal';
import { FamilyDetailModal } from '../FamilyDetailModal';
import { useModalState } from '@/hooks';
import { GetUnlimitedModal } from '../GetUnlimitedModal';
import { RemindGuestsModal } from '../RemindGuestsModal';
import { NoteModal } from '../EventFormModal/forms/BaseInfoForm/component';

interface Props {
  visible: boolean;
  onClose: () => void;

  id: number;
}

export const EventDetailModal = ({ onClose, visible, id }: Props) => {
  const [familyId, setFamilyId] = useModalState<number>({
    defaultValue: 0,
    close: () => 0,
  });

  const {
    isLoading,
    isLoadingActions,
    detail,
    isMine,
    selectedChildren,
    kids,
    setSelectedChildren,
    isUpdated,
    setId,
    modalType,
    setModalType,
    newId,
    isEnded,
    isCanEdited,
    hasAccess,
    onAccept,
    onDuplicate,
    onUpdateNote,
    onCreateNoteToHost,
    onUpdateNoteToHost,
    guestNoteFromMyFamily,
  } = useData({ id, onClose });

  const _id = useMemo(
    () => (modalType === 'form' ? newId : undefined),
    [modalType, newId],
  );

  return (
    <ActionSheetLayout
      isLastInStack={!modalType && !familyId}
      isLoading={isLoading || newId !== detail?.id || isLoadingActions}
      title=""
      onClose={onClose}
      visible={visible}>
      {!isLoading && detail && (
        <ScrollView showsVerticalScrollIndicator={false}>
          <Container gap="small">
            <EventDetailCard
              event={detail}
              onExpandHosts={() => {
                if (detail.hostKids.length > 1) {
                  setModalType('hosts');
                } else {
                  setFamilyId(detail.hostKids?.[0]?.familyId || 0);
                }
              }}
              isMine={isMine}
              onOpenLocationModal={() => setModalType('location')}
            />

            <NoteField note={detail?.note || ''} />

            <View
              style={[
                styles.children,
                isMine && !kids.length && { minHeight: undefined },
              ]}>
              <Typography type="subHeadlineSemiBold" style={styles.comingTitle}>
                {isMine ? 'Who’s coming:' : 'Select who’s going:'}
              </Typography>
              {isMine ? (
                !!kids.length && (
                  <FlatList
                    style={styles.list}
                    contentContainerStyle={styles.listContainer}
                    data={kids}
                    horizontal
                    showsHorizontalScrollIndicator={false}
                    keyExtractor={({ id }) => `${id}`}
                    renderItem={({ item }) => (
                      <ShortChildCard
                        onPress={() => setFamilyId(item.familyId || 0)}
                        isActive={item.isAccepted}
                        child={item}
                        withGuestNote
                      />
                    )}
                  />
                )
              ) : (
                <IncomingChildrenView
                  kids={kids}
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
              <Emails
                emails={detail.eventEmailInvitations}
                eventType={detail.type}
                isMine={isMine}
              />
            </View>
          </Container>
          <Container gap="small" style={styles.footer}>
            <View style={styles.buttons}>
              {isEnded ? (
                <View style={[styles.button, styles.endedWrapper]}>
                  <Typography type="button" color="darkDisabled">
                    Event ended
                  </Typography>
                  <OffIcon color={palette.text.darkDisabled} />
                </View>
              ) : isMine ? (
                <SecondaryButton
                  disabled={!isCanEdited}
                  rightIcon={EditIcon}
                  onPress={() => setModalType('form')}
                  wrapperStyle={styles.button}>
                  Edit
                </SecondaryButton>
              ) : (
                <PrimaryButton
                  disabled={!isCanEdited || !isUpdated}
                  rightIcon={props => (
                    <CheckMarkIcon {...props} height={15} width={15} />
                  )}
                  onPress={onAccept}
                  wrapperStyle={styles.button}>
                  Save
                </PrimaryButton>
              )}
              {(!isEnded || isMine) && (
                <SecondaryButton
                  rightIcon={
                    isEnded ? DuplicateIcon : isMine ? MeatballsIcon : NoteIcon
                  }
                  onPress={onDuplicate}
                  wrapperStyle={styles.button}>
                  {isEnded ? 'Duplicate' : ''}
                </SecondaryButton>
              )}
            </View>
          </Container>
        </ScrollView>
      )}

      <LocationModal
        onClose={() => setModalType('')}
        visible={modalType === 'location'}>
        {detail?.location || ''}
      </LocationModal>

      <EventActionsModal
        isMine={isMine}
        onClose={() => setModalType('')}
        onDuplicate={() => {
          if (hasAccess) {
            return setModalType('form_duplicate');
          }
          setModalType('subscription-limit');
        }}
        onRemind={() => setModalType('remind')}
        visible={modalType === 'actions'}
      />

      <RemindGuestsModal
        visible={modalType === 'remind'}
        onClose={() => setModalType('')}
        onEdit={() => setModalType('note')}
      />

      <NoteModal
        onClose={() => setModalType('')}
        visible={modalType === 'note'}
        note={detail?.note || ''}
        onChange={onUpdateNote}
      />

      <NoteModal
        type="noteToHost"
        onClose={() => setModalType('')}
        visible={modalType === 'note-to-host'}
        note={guestNoteFromMyFamily?.note || ''}
        onChange={
          guestNoteFromMyFamily ? onUpdateNoteToHost : onCreateNoteToHost
        }
      />

      <FamilyDetailModal
        id={familyId}
        onClose={() => setFamilyId(0)}
        visible={!!familyId}
      />

      <EventFormModal
        onGlobalClose={() => {
          onClose();
          setModalType('');
        }}
        visible={['form', 'form_duplicate'].includes(modalType)}
        onClose={id => {
          if (id) {
            setId(id);
          }
          setModalType('');
        }}
        id={_id}
        copyFrom={modalType === 'form_duplicate' && detail ? detail : undefined}
      />

      <EventHostsModal
        onPressOnChild={id => {
          setFamilyId(id);
          setModalType('');
        }}
        visible={modalType === 'hosts'}
        onClose={() => setModalType('')}
        kids={detail?.hostKids || []}
      />
      <GetUnlimitedModal
        onClose={() => setModalType('')}
        visible={modalType === 'subscription-limit'}
      />
    </ActionSheetLayout>
  );
};
