import { EVENT_COLORS, EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import { Dispatch, SetStateAction, useState } from 'react';
import {
  Control,
  Controller,
  UseFormWatch,
  useFieldArray,
} from 'react-hook-form';
import { useData } from './useData';
import { Container, Typography } from '@/components/base';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';
import { getNewArr, groupKidsByFamily } from '@/helpers';
import { ScrollView } from 'react-native-gesture-handler';
import {
  EmailField,
  FriendPickerModal,
  InviteIconModal,
  NoteModal,
} from './component';
import EditIcon from '@/assets/icons/pencil.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import CloseIcon from '@/assets/icons/close.svg';
import palette from '@/themes/palettes/light.palette';
import { ActionSheetLayout } from '@/components/layouts';
import { DateTimePicker } from '@/components/DateTimePicker';
import { Input, MultilineInput } from '@/components/inputs';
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

interface ConfirmModalState {
  visible: true;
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

  const { children } = useData();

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

  const { append, fields, remove } = useFieldArray({
    control,
    name: 'emails',
  });

  return (
    <ActionSheetLayout
      isLoading={isLoading}
      visible={visible}
      onClose={onClose}
      leftIcon={Icon}
      rightIcon={
        typedType === 'INVITE' && (
          <IconButton
            padding={0}
            onPress={() => setModalType('invite-icon-modal')}>
            <EditIcon />
          </IconButton>
        )
      }
      titleColor={EVENT_COLORS[typedType]}
      title={EVENT_TITLES[typedType]}>
      <ScrollView>
        <Container gap="small">
          <Controller
            control={control}
            name="date"
            render={({ field: { value, onChange }, fieldState: { error } }) => (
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
            render={({ field: { value, onChange }, fieldState: { error } }) => (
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
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <View style={styles.childrenWrapper}>
                <View style={styles.header}>
                  <Typography color={'tertiary'} type="footnote">
                    From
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
            render={({ field: { onChange, value }, fieldState: { error } }) => (
              <View style={styles.childrenWrapper}>
                <View style={styles.header}>
                  <Typography color="tertiary" type="footnote">
                    Share with
                  </Typography>

                  {!!error && (
                    <Typography color="error" type="smallerCaption">
                      {error.message}
                    </Typography>
                  )}
                </View>
                <ScrollView horizontal contentContainerStyle={styles.receivers}>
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

                <FriendPickerModal
                  visible={modalType === 'friend-picker'}
                  onClose={() => setModalType('')}
                  onChange={onChange}
                  value={value}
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

          <View>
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
            render={({ field: { value, onChange }, fieldState: { error } }) => (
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
                  Save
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
        visible={confirmModalState?.visible || false}
        onClose={() => setConfirmModalState(undefined)}
        onSubmit={confirmModalState?.onSubmit}
        title="Want to update the event?"
        subTitle="Rescheduling to a different date will cancel this event and create a new one."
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
