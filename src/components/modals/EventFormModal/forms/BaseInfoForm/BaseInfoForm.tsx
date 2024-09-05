import { EVENT_COLORS, EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from 'react';
import {
  Control,
  Controller,
  UseFormWatch,
  useFieldArray,
} from 'react-hook-form';

import { useData } from './useData';
import { Container, ExtendedScrollView, Typography } from '@/components/base';
import {
  Platform,
  TouchableOpacity,
  useWindowDimensions,
  View,
} from 'react-native';
import { styles } from './styles';
import { getNewArr, groupKidsByFamily, showToast } from '@/helpers';
import { ScrollView } from 'react-native-gesture-handler';
import { EmailField, InviteIconModal, NoteModal } from './component';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import CloseIcon from '@/assets/icons/close.svg';
import EditIcon from '@/assets/icons/pencil.svg';
import PlusIcon from '@/assets/icons/plus.svg';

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
import { PickFriendsModal, CancelEventModal } from '@/components/modals';
import { useKeyboardContext } from '@/hooks';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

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
  id?: number;
  isDirty: boolean;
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
  id = 0,
  isDirty,
}: Props) => {
  const [modalType, setModalType] = useState<ModalTypes | ''>('');

  const { height } = useWindowDimensions();
  const { top, bottom } = useSafeAreaInsets();
  const { height: keyboardHeight, isOpened: isKeyboardOpened } =
    useKeyboardContext();

  const maxHeight = useMemo(
    () =>
      height -
      top -
      bottom -
      (!isKeyboardOpened && !modalType ? keyboardHeight : 0) -
      128,
    [isKeyboardOpened, keyboardHeight, bottom, top, height, modalType],
  );

  const {
    children,

    isEventStarted,
    eventDate,
    eventType,
  } = useData({ onClose, visible });

  const typedType = type as Event.Types;

  const Icon =
    typedType === 'INVITE'
      ? INVITE_EVENT_ICONS[watch('eventIcon') ?? 1]
      : EVENT_ICONS[typedType];

  const _onSubmit =
    ({ endDate }: Event.Form['date']) =>
    () => {
      const isInThePast = (date: Date) => moment(date).diff(moment()) < 0;

      if (isInThePast(endDate)) {
        return showToast({
          type: 'error',
          props: {
            icon: 'excited_face',
          },
          title: 'Please choose a future end time.',
        });
      }

      if (
        !watch('emails').filter(({ value }) => value).length &&
        !watch('guestKids').length
      ) {
        return showToast({
          type: 'error',
          props: {
            icon: 'excited_face',
          },
          title: 'Please add at least one guest or email.',
        });
      }

      onSubmit();
    };

  const { append, fields, remove } = useFieldArray({
    control,
    name: 'emails',
  });

  return (
    <ActionSheetLayout
      isLastInStack={!modalType}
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
        <>
          <ExtendedScrollView
            keyboardShouldPersistTaps={'always'}
            style={[styles.content]}>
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
                    placeholder={
                      type === 'OPEN_HOUSE' ? 'My place' : 'Location'
                    }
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
                              getNewArr({
                                entities: value,
                                entity: child.id,
                              }),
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
                name="type"
                control={control}
                render={({ field: { value } }) => (
                  <TouchableOpacity
                    onPress={() => append({ value: '' })}
                    activeOpacity={0.6}
                    style={styles.emailAddButton}>
                    <Typography
                      type="footnote"
                      style={{
                        color: EVENT_COLORS[value as keyof typeof EVENT_COLORS],
                      }}>
                      Add guest with email
                    </Typography>
                  </TouchableOpacity>
                )}
              />

              <View style={styles.emails}>
                {fields.map(({ id }, index) => (
                  <Controller
                    key={id}
                    name={`emails.${index}.value`}
                    control={control}
                    render={({
                      field: { onChange, value },
                      fieldState: { error },
                    }) => (
                      <EmailField
                        onRemove={() => remove(index)}
                        value={value}
                        onChange={onChange}
                        error={error?.message}
                      />
                    )}
                  />
                ))}
              </View>

              <Controller
                control={control}
                name="note"
                render={({ field: { value, onChange } }) => (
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
            </Container>
          </ExtendedScrollView>

          <Container gap="small" style={styles.footer}>
            <Controller
              name="date"
              control={control}
              render={({ field: { value } }) => (
                <PrimaryButton
                  wrapperStyle={styles.button}
                  rightIcon={props => (
                    <CheckMarkIcon {...props} height={15} width={15} />
                  )}
                  disabled={!isValid || !isDirty}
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
          </Container>
        </>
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
        title="Update event?"
        subTitle={
          'Change date/time/location will cancel this event and create a new one.'
        }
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
