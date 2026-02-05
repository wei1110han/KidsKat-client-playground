import {
  ActionSheetLayout,
  Container,
  Typography,
  ShortChildCard,
  PrimaryButton,
  SecondaryButton,
  EventDetailCard,
  EventDetailCardVariants,
} from '@/components';
import { useData } from './useData';
import { FlatList, ScrollView, View } from 'react-native';
import { useMemo } from 'react';
import { styles } from './styles';
import { Emails, IncomingChildrenView, LocationModal } from './components';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import EditIcon from '@/assets/icons/edit.svg';
import OffIcon from '@/assets/icons/off.svg';
import DuplicateIcon from '@/assets/icons/copy-from.svg';
import NoteIcon from '@/assets/icons/note.svg';
import MeatballsIcon from '@/assets/icons/meatballs.svg';
import HappyIcon from '@/assets/icons/happy.svg';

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
import { EVENT_COLORS, EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import { PhoneActionsModal } from '../PhoneActionsModal';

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
    contactPhoneNumber,
  } = useData({ id, onClose });

  const _id = useMemo(
    () => (modalType === 'form' ? newId : undefined),
    [modalType, newId],
  );

  const prefilledInvite = useMemo(
    () => (detail ? { ...detail, type: 'INVITE' as Event.Types } : undefined),
    [detail],
  );

  return (
    detail && (
      <ActionSheetLayout
        isLastInStack={!modalType && !familyId}
        isLoading={isLoading || newId !== detail?.id || isLoadingActions}
        title={
          <View style={styles.row8}>
            {EVENT_ICONS[detail.type]}
            <Typography
              type="smallTitle"
              style={{ color: EVENT_COLORS[detail.type] }}>
              {EVENT_TITLES[detail.type]}
            </Typography>
          </View>
        }
        onClose={onClose}
        visible={visible}>
        {!isLoading && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <Container gap="small">
              <EventDetailCard
                variant={EventDetailCardVariants.Extended}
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

              {detail.type === 'INVITE' && (
                <View
                  style={[
                    styles.children,
                    isMine && !kids.length && { minHeight: undefined },
                  ]}>
                  <Typography
                    type="subHeadlineSemiBold"
                    style={styles.comingTitle}>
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
                      onSelectChild={(child) =>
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
              )}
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
                ) : detail.type === 'AVAILABLE' ? (
                  <SecondaryButton
                    onPress={() => setModalType('contact-friend')}
                    disabled={!contactPhoneNumber}
                    wrapperStyle={styles.button}>
                    Contact Friend
                  </SecondaryButton>
                ) : (
                  <PrimaryButton
                    disabled={!isCanEdited || !isUpdated}
                    rightIcon={(props) => (
                      <CheckMarkIcon {...props} height={15} width={15} />
                    )}
                    onPress={onAccept}
                    wrapperStyle={styles.button}>
                    Save
                  </PrimaryButton>
                )}

                {isEnded ? (
                  <SecondaryButton
                    rightIcon={DuplicateIcon}
                    onPress={onDuplicate}
                    wrapperStyle={styles.button}>
                    Duplicate
                  </SecondaryButton>
                ) : isMine ? (
                  detail.type === 'INVITE' ? (
                    <SecondaryButton
                      rightIcon={MeatballsIcon}
                      onPress={onDuplicate}
                      wrapperStyle={styles.button}
                    />
                  ) : (
                    <SecondaryButton
                      rightIcon={DuplicateIcon}
                      onPress={onDuplicate}
                      wrapperStyle={styles.button}>
                      Duplicate
                    </SecondaryButton>
                  )
                ) : detail.type === 'INVITE' ? (
                  <SecondaryButton
                    rightIcon={NoteIcon}
                    onPress={onDuplicate}
                    wrapperStyle={styles.button}
                  />
                ) : detail.type === 'AVAILABLE' ? (
                  <PrimaryButton
                    rightIcon={HappyIcon}
                    onPress={() => setModalType('create-invite')}
                    wrapperStyle={styles.button}>
                    Invite
                  </PrimaryButton>
                ) : null}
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
          phoneNumber={contactPhoneNumber}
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
          onClose={(id) => {
            if (id) {
              setId(id);
            }
            setModalType('');
          }}
          id={_id}
          copyFrom={
            modalType === 'form_duplicate' && detail ? detail : undefined
          }
        />

        {modalType === 'create-invite' && (
          <EventFormModal
            onGlobalClose={() => {
              onClose();
              setModalType('');
            }}
            visible
            onClose={() => {
              setModalType('');
            }}
            copyFrom={prefilledInvite}
          />
        )}

        <EventHostsModal
          onPressOnChild={(id) => {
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

        {contactPhoneNumber && (
          <PhoneActionsModal
            phone={contactPhoneNumber}
            visible={modalType === 'contact-friend'}
            onClose={() => setModalType('')}
          />
        )}
      </ActionSheetLayout>
    )
  );
};
