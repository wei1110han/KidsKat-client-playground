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
import ShareIcon from '@/assets/icons/share.svg';
import OffIcon from '@/assets/icons/off.svg';
import DuplicateIcon from '@/assets/icons/copy-from.svg';
import MeatballsIcon from '@/assets/icons/meatballs.svg';

import { EventFormModal } from '../EventFormModal';
import { getNewArr, groupKidsByFamily } from '@/helpers';
import { EventHostsModal } from '../EventHostsModal';
import moment from 'moment-timezone';
import palette from '@/themes/palettes/light.palette';
import { EventActionsModal } from '../EventActionsModal';
import { useSelector } from 'react-redux';
import { refreshSelectors } from '@/bus/refresh';
import { FamilyDetailModal } from '../FamilyDetailModal';
import { useActionMiddleware, useModalState, useSubscription } from '@/hooks';
import { GetUnlimitedModal } from '../GetUnlimitedModal';
import { RemindGuestsModal } from '../RemindGuestsModal';
import { NoteModal } from '../EventFormModal/forms/BaseInfoForm/component';

interface Props {
  visible: boolean;
  onClose: () => void;

  id: number;
}

export const EventDetailModal = ({ onClose, visible, id }: Props) => {
  const { isSubscribed, isTrial } = useSubscription();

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
    onAccept,
    setSelectedChildren,
    isUpdated,
    setId,
    modalType,
    setModalType,
    newId,
    onUpdateNote,
  } = useData({ id, onClose });

  const today = useSelector(refreshSelectors.getDate);

  const onDuplicate = useActionMiddleware(() => {
    if (!isEnded) {
      return setModalType('actions');
    }

    if (isSubscribed || isTrial) {
      return setModalType('form_duplicate');
    }

    setModalType('subscription-limit');
  });

  const kids = useMemo(() => {
    if (!detail || !detail?.hostKids) return [];

    return [
      ...(groupKidsByFamily(detail.guestKids || []).map(child => ({
        ...child,
        isAccepted: child.status === 'COMING',
      })) || []),
    ];
  }, [detail]);

  const _id = useMemo(
    () => (modalType === 'form' ? newId : undefined),
    [modalType, newId],
  );
  const isCanEdited = useMemo(() => {
    if (!detail) return null;

    return !moment(new Date(detail.endDate)).isBefore();
  }, [detail]);

  const isEnded = useMemo(() => {
    if (!detail) return '';

    return moment().isAfter(moment(detail.endDate));
  }, [today, detail]);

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
                  rightIcon={isEnded ? DuplicateIcon : MeatballsIcon}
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
          if (isSubscribed || isTrial) {
            return setModalType('form_duplicate');
          }
          setModalType('subscription-limit');
        }}
        onRemind={() => {
          setModalType('remind');
        }}
        visible={modalType === 'actions'}
      />

      <RemindGuestsModal
        visible={modalType === 'remind'}
        onClose={() => {
          setModalType('');
        }}
        onEdit={() => {
          setModalType('note');
        }}
      />

      <NoteModal
        onClose={() => setModalType('')}
        visible={modalType === 'note'}
        note={detail?.note || ''}
        onChange={onUpdateNote}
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
