import { ActionSheetLayout } from '@/components/layouts';
import { useData } from './useData';
import { Container, Typography } from '@/components/base';
import { ShortChildCard } from '@/components/cards';
import { FlatList, ScrollView, TouchableOpacity, View } from 'react-native';
import { useMemo } from 'react';
import { styles } from './styles';
import { EventDetailCard, IncomingChildrenView } from './components';
import { PrimaryButton, SecondaryButton } from '@/components/buttons';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import EditIcon from '@/assets/icons/edit.svg';
import NoteIcon from '@/assets/icons/note.svg';
import ShareIcon from '@/assets/icons/share.svg';
import OffIcon from '@/assets/icons/off.svg';
import DuplicateIcon from '@/assets/icons/copy-from.svg';

import { EventFormModal } from '../EventFormModal';
import { getNewArr, groupKidsByFamily } from '@/helpers';
import { EventHostsModal } from '../EventHostsModal';
import moment from 'moment-timezone';
import palette from '@/themes/palettes/light.palette';
import { NoteModal } from '../NoteModal';
import { EventActionsModal } from '../EventActionsModal';
import { useSelector } from 'react-redux';
import { refreshSelectors } from '@/bus/refresh';

interface Props {
  visible: boolean;
  onClose: () => void;

  id: number;
}

export const EventDetailModal = ({ onClose, visible, id }: Props) => {
  const {
    isLoading,
    detail,
    isMine,
    selectedChildren,
    onAccept,
    setSelectedChildren,
    isUpdated,
    setId,
    modalType,
    setModalType,
  } = useData({ id, onClose });

  const today = useSelector(refreshSelectors.getDate);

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
    () => (modalType === 'form' ? id : undefined),
    [modalType],
  );

  const isCanEdited = useMemo(() => {
    if (!detail) return null;

    return !moment(new Date(detail.startDate)).isBefore();
  }, [detail]);

  const isEnded = useMemo(() => {
    if (!detail) return '';

    return moment().isAfter(moment(detail.endDate));
  }, [today, detail]);

  return (
    <ActionSheetLayout
      isLoading={isLoading || detail?.id !== id}
      title=""
      onClose={onClose}
      visible={visible}>
      <Container style={styles.wrapper}>
        {!isLoading && detail?.id === id && (
          <ScrollView showsVerticalScrollIndicator={false}>
            <EventDetailCard
              event={detail}
              onExpandHosts={() => setModalType('hosts')}
              isMine={isMine}
            />

            {!!detail.note && (
              <TouchableOpacity
                onPress={() => setModalType('note')}
                style={styles.noteWrapper}
                activeOpacity={0.6}>
                <NoteIcon color={palette.text.hints} />
                <Typography
                  style={styles.note}
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  type="bodyLight">
                  {detail.note}
                </Typography>
              </TouchableOpacity>
            )}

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

            <View style={styles.footer}>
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
                    disabled={!isCanEdited}
                    rightIcon={isEnded ? DuplicateIcon : ShareIcon}
                    onPress={() => {
                      if (!isEnded) {
                        return setModalType('actions');
                      }

                      setModalType('form_duplicate');
                    }}
                    wrapperStyle={styles.button}>
                    {isEnded ? 'Duplicate' : ''}
                  </SecondaryButton>
                )}
              </View>
            </View>
          </ScrollView>
        )}
      </Container>

      {/* <CancelEventModal
        visible={modalType === 'cancel'}
        onClose={() => setModalType('')}
        id={id}
        date={date}
        type={detail?.type}
        onGlobalClose={onClose}
      /> */}

      <EventActionsModal
        isMine={isMine}
        onClose={() => setModalType('')}
        onDuplicate={() => setModalType('form_duplicate')}
        visible={modalType === 'actions'}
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
        visible={modalType === 'hosts'}
        onClose={() => setModalType('')}
        kids={detail?.hostKids || []}
      />
      <NoteModal
        note={detail?.note || ''}
        onClose={() => setModalType('')}
        visible={modalType === 'note'}
      />
    </ActionSheetLayout>
  );
};
