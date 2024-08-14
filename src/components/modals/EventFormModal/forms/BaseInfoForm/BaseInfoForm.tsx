import { EVENT_COLORS, EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import { Dispatch, SetStateAction, useMemo, useState } from 'react';
import { Control, Controller, UseFormWatch } from 'react-hook-form';
import { useData } from './useData';
import { Container, Typography } from '@/components/base';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { getNewArr, groupKidsByFamily } from '@/helpers';
import { ScrollView } from 'react-native-gesture-handler';
import { InviteIconModal, NoteModal } from './component';
import EditIcon from '@/assets/icons/pencil.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import CloseIcon from '@/assets/icons/close.svg';
import palette from '@/themes/palettes/light.palette';
import { ActionSheetLayout } from '@/components/layouts';
import { DateTimePicker } from '@/components/DateTimePicker';
import { Input } from '@/components/inputs';
import {
  IconButton,
  PrimaryButton,
  SecondaryButton,
} from '@/components/buttons';
import { ShortChildCard } from '@/components/cards';
import { ConfirmModal } from '@/components/modals/ConfirmModal';
import moment from 'moment-timezone';
import { INVITE_EVENT_ICONS } from '@/bus/event/constants';
import { CancelEventModal } from '@/components/modals/CancelEventModal';
import { PickFriendsModal } from '@/components/modals/PickFriendsModal';

interface ConfirmModalState {
  type: ('date' | 'location')[];
  onSubmit: () => Promise<void>;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  control: Control<Event.Form>;
  type: Event.Types | '';
  isValid: boolean;
  onSubmit: () => void;
  isLoading?: boolean;
  setConfirmModalState: Dispatch<SetStateAction<ConfirmModalState | undefined>>;
  confirmModalState: ConfirmModalState | undefined;
  watch: UseFormWatch<Event.Form>;

  onGlobalClose?: () => void;
  eventDate?: string;
  id?: number;
  eventType?: Event.Types;
}

type ModalTypes =
  | 'friend-picker'
  | 'hints'
  | 'date-warning'
  | 'invite-icon-modal'
  | 'cancel-event'
  | 'note';

const getError = (error: any): any => {
  if (error?.date?.date) return error?.date?.date;

  const key = ['date', 'startTime', 'endTime'].find(key => error?.[key]);
  if (!key) return null;
  return error[key as keyof typeof key];
};

export const BaseInfoForm = ({
  control,
  isValid,
  onClose,
  onSubmit,
  type,
  visible,
  isLoading,
  confirmModalState,
  setConfirmModalState,
  watch,
  onGlobalClose = () => {},

  eventDate = '',
  eventType,
  id = 0,
}: Props) => {
  const [modalType, setModalType] = useState<ModalTypes | ''>('');

  const { children } = useData({ onClose, visible });

  const typedType = type as Event.Types;

  const Icon =
    typedType === 'INVITE'
      ? INVITE_EVENT_ICONS[watch('eventIcon') ?? 1]
      : EVENT_ICONS[typedType];

  const _onSubmit =
    ({ endDate, startDate }: Event.Form['date']) =>
    () => {
      const isInThePast = (date: Date) => moment(date).diff(moment()) < 0;

      if (isInThePast(endDate) || isInThePast(startDate)) {
        return setModalType('date-warning');
      }

      onSubmit();
    };

  const confirmTitle = useMemo(() => {
    if (!confirmModalState) return '';

    const { type } = confirmModalState;

    if (type.length > 1) {
      return 'Rescheduling to a different date or changing an event location will cancel this event and create a new one.';
    }
    if (type[0] === 'date') {
      return 'Rescheduling to a different date will cancel this event and create a new one.';
    }

    if (type[0] === 'location') {
      return 'Changing an event location will cancel this event and create a new one.';
    }

    return '';
  }, [confirmModalState]);

  return (
    <ActionSheetLayout
      isLoading={isLoading}
      visible={visible}
      onClose={onClose}
      leftIcon={Icon}
      onTitlePress={
        typedType === 'INVITE'
          ? () => setModalType('invite-icon-modal')
          : undefined
      }
      rightIcon={typedType === 'INVITE' && <EditIcon />}
      titleColor={EVENT_COLORS[typedType]}
      title={EVENT_TITLES[typedType]}>
      {!!children.length && (
        <ScrollView>
          <Container gap="small">
            <Controller
              control={control}
              name="date"
              render={({
                field: { value, onChange },
                fieldState: { error },
              }) => (
                <DateTimePicker
                  error={error?.message || getError(error)?.message}
                  onChange={onChange}
                  value={value}
                  title="Pick friends"
                />
              )}
            />

            <Controller
              control={control}
              name="location"
              render={({
                field: { value, onChange },
                fieldState: { error },
              }) => (
                <Input
                  value={value}
                  error={error?.message}
                  placeholder={type === 'OPEN_HOUSE' ? 'My place' : 'Location'}
                  onChangeText={onChange}
                  maxChars={70}
                />
              )}
            />

            <Controller
              control={control}
              name="hostKids"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <View style={styles.childrenWrapper}>
                  <View style={styles.header}>
                    <Typography color={'tertiary'} type="footnote">
                      From:
                    </Typography>
                    {!!error && (
                      <Typography color="error" type="smallerCaption">
                        {error.message}
                      </Typography>
                    )}
                  </View>

                  <ScrollView
                    contentContainerStyle={styles.children}
                    horizontal
                    showsHorizontalScrollIndicator={false}>
                    {children.map(child => (
                      <ShortChildCard
                        key={child.id}
                        child={child}
                        isActive={value.includes(child.id)}
                        onPress={() =>
                          onChange(
                            getNewArr({ entities: value, entity: child.id }),
                          )
                        }
                      />
                    ))}
                  </ScrollView>
                </View>
              )}
            />

            <Controller
              control={control}
              name="guestKids"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <View style={styles.childrenWrapper}>
                  <View style={styles.header}>
                    <Typography color="tertiary" type="footnote">
                      Share with:
                    </Typography>

                    {!!error && (
                      <Typography color="error" type="smallerCaption">
                        {error.message}
                      </Typography>
                    )}
                  </View>
                  <ScrollView
                    horizontal
                    contentContainerStyle={styles.receivers}>
                    <IconButton
                      padding={0}
                      onPress={() => setModalType('friend-picker')}>
                      <PlusIcon color={palette.text.tertiary} />
                    </IconButton>

                    {groupKidsByFamily(value).map(child => (
                      <View key={child.id} style={styles.receiver}>
                        <ShortChildCard child={child} isActive />
                        <IconButton
                          style={styles.receiverClose}
                          padding={4}
                          onPress={() =>
                            onChange(
                              getNewArr({
                                entities: value,
                                entity: child,
                                key: 'id',
                              }),
                            )
                          }>
                          <CloseIcon color={palette.text.hints} />
                        </IconButton>
                      </View>
                    ))}
                  </ScrollView>

                  <PickFriendsModal
                    title="Select friends"
                    visible={modalType === 'friend-picker'}
                    onClose={() => setModalType('')}
                    onChange={onChange}
                    value={value}
                    withTags
                    onGlobalClose={onClose}
                    isCalendar
                  />
                </View>
              )}
            />

            <Controller
              control={control}
              name="note"
              render={({
                field: { value, onChange },
                fieldState: { error },
              }) => (
                <>
                  <TouchableOpacity
                    style={styles.noteWrapper}
                    activeOpacity={0.6}
                    onPress={() => setModalType('note')}>
                    <Typography
                      type="bodySmall"
                      color={value ? 'default' : 'tertiary'}>
                      {value || 'Note from host'}
                    </Typography>
                  </TouchableOpacity>

                  <NoteModal
                    onClose={() => setModalType('')}
                    visible={modalType === 'note'}
                    note={value}
                    onChange={onChange}
                  />
                </>
              )}
            />

            <View style={styles.footer}>
              <Controller
                name="date"
                control={control}
                render={({ field: { value } }) => (
                  <PrimaryButton
                    wrapperStyle={styles.button}
                    rightIcon={props => (
                      <CheckMarkIcon {...props} height={15} width={15} />
                    )}
                    disabled={!isValid}
                    onPress={_onSubmit(value)}>
                    {id ? 'Save' : 'Create'}
                  </PrimaryButton>
                )}
              />

              {!!id && (
                <SecondaryButton
                  wrapperStyle={styles.button}
                  onPress={() => setModalType('cancel-event')}
                  rightIcon={props => (
                    <CloseIcon {...props} width={12} height={12} />
                  )}>
                  Cancel event
                </SecondaryButton>
              )}
            </View>
          </Container>
        </ScrollView>
      )}

      <Controller
        name="eventIcon"
        control={control}
        render={({ field: { value, onChange } }) => (
          <InviteIconModal
            onClose={() => setModalType('')}
            activeIcon={value ?? 1}
            onChange={onChange}
            visible={modalType === 'invite-icon-modal'}
          />
        )}
      />

      <ConfirmModal
        visible={!!confirmModalState?.type.length}
        onClose={() => setConfirmModalState(undefined)}
        onSubmit={confirmModalState?.onSubmit}
        title="Want to update the event?"
        subTitle={confirmTitle}
      />

      <ConfirmModal
        visible={modalType === 'date-warning'}
        onClose={() => setModalType('')}
        onSubmit={() => {}}
        buttonTitle="Ok"
        title="Date is in the past"
        subTitle="Please pick a future date to schedule your event."
      />

      <ConfirmModal
        visible={modalType === 'hints'}
        onClose={() => setModalType('')}
        onSubmit={() => {}}
        buttonTitle="Ok"
        title="Max number of guests"
        subTitle="Once the number of accepted guests reaches this limit, this Open House will no longer be visible to additional guests."
      />

      <CancelEventModal
        onClose={() => setModalType('')}
        onGlobalClose={onGlobalClose}
        visible={modalType === 'cancel-event'}
        date={eventDate}
        id={id}
        type={eventType}
      />
    </ActionSheetLayout>
  );
};
