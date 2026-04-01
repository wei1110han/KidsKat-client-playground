import {
  EVENT_COLORS,
  EVENT_ICONS,
  EVENT_TITLES,
  Event,
  InviteEventIcons,
} from '@/bus/event';
import { Dispatch, SetStateAction, useCallback, useState } from 'react';
import {
  Control,
  Controller,
  UseFormGetValues,
  UseFormTrigger,
  UseFormWatch,
} from 'react-hook-form';

import { useData } from './useData';
import { Container, ExtendedScrollView, Typography } from '@/components/base';
import { TouchableOpacity, View } from 'react-native';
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
import ExcitedFaceIcon from '@/assets/icons/toast/excited-face.svg';
import moment from 'moment-timezone';
import { INVITE_EVENT_ICONS } from '@/bus/event/constants';
import { PickFriendsModal, CancelEventModal } from '@/components/modals';
import {
  LOCATION_PLACEHOLDERS,
  NOTES_PLACEHOLDERS,
  SHARE_TITLES,
} from './constants';
import { MAX_LOCATION_CHARS, OPACITY } from '@/constants';

interface ConfirmModalState {
  type: ('date' | 'location')[];
  onSubmit: () => Promise<void>;
}

interface Props {
  visible: boolean;
  onClose: () => void;
  control: Control<Event.Form>;
  type: Event.Types;
  isValid: boolean;
  onSubmit: () => void;
  isLoading?: boolean;
  setConfirmModalState: Dispatch<SetStateAction<ConfirmModalState | undefined>>;
  confirmModalState: ConfirmModalState | undefined;
  notifyModalVisible: boolean;
  onNotifyChoice: (notifyFriends: boolean) => void;
  onNotifyDismiss: () => void;
  watch: UseFormWatch<Event.Form>;
  getValues: UseFormGetValues<Event.Form>;
  trigger?: UseFormTrigger<Event.Form>;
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

  const key = ['date', 'startTime', 'endTime'].find((key) => error?.[key]);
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
  notifyModalVisible,
  onNotifyChoice,
  onNotifyDismiss,
  watch,
  getValues,
  trigger,
  onGlobalClose = () => {},
  id = 0,
  isDirty,
}: Props) => {
  const [modalType, setModalType] = useState<ModalTypes | ''>('');

  const {
    fields,
    children,
    eventDate,
    eventType,
    stringEmails,
    remove,
    populateEmails,
    stringifyEmails,
  } = useData({
    control,
    getValues,
    trigger,
    onClose,
    visible,
  });

  const Icon =
    type === 'INVITE'
      ? INVITE_EVENT_ICONS[watch('eventIcon') || InviteEventIcons.Occasions]
      : EVENT_ICONS[type];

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

  const handleOpenFriendPicker = useCallback(() => {
    stringifyEmails();
    setModalType('friend-picker');
  }, [stringifyEmails]);

  return (
    <ActionSheetLayout
      isLastInStack={!modalType}
      isLoading={isLoading}
      visible={visible}
      onClose={onClose}
      leftIcon={Icon}
      onTitlePress={
        type === 'INVITE' ? () => setModalType('invite-icon-modal') : undefined
      }
      rightIcon={type === 'INVITE' && <EditIcon />}
      titleColor={EVENT_COLORS[type]}
      title={EVENT_TITLES[type]}>
      {!!children.length && (
        <ExtendedScrollView keyboardShouldPersistTaps={'always'}>
          <Container gap="small">
            <Controller
              control={control}
              name="date"
              render={({
                field: { value, onChange },
                fieldState: { error },
              }) => (
                <DateTimePicker
                  type={type === 'CAMP' ? 'date' : 'dateTime'}
                  error={error?.message || getError(error)?.message}
                  onChange={onChange}
                  value={value}
                />
              )}
            />

            {type !== 'AVAILABLE' && (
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
                    placeholder={LOCATION_PLACEHOLDERS[type]}
                    onChangeText={(text) => onChange(text.trim())}
                    maxChars={MAX_LOCATION_CHARS}
                    parseLinks
                  />
                )}
              />
            )}

            <Controller
              control={control}
              name="hostKids"
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <View style={styles.childrenWrapper}>
                  <View style={styles.header}>
                    <Typography color="tertiary" type="footnote">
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
                    {children.map((child) => (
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
                      {SHARE_TITLES[type]}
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
                      contentContainerStyle={styles.addChildButton}
                      padding={0}
                      onPress={handleOpenFriendPicker}>
                      <PlusIcon color={palette.text.default} />
                    </IconButton>

                    {groupKidsByFamily(value).map((child) => (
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
                    title={type === 'INVITE' ? undefined : 'Select friends'}
                    isInvite={type === 'INVITE'}
                    withTags
                    withGroups
                    value={value}
                    emailsString={stringEmails}
                    visible={modalType === 'friend-picker'}
                    onClose={() => setModalType('')}
                    onChange={onChange}
                    onEmailsChange={populateEmails}
                  />
                </View>
              )}
            />

            <View style={styles.emails}>
              {fields.map(({ id: fieldId }, index) => (
                <Controller
                  key={fieldId}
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
                    activeOpacity={OPACITY.ACTIVE}
                    onPress={() => setModalType('note')}>
                    <Typography
                      type="bodySmall"
                      color={value ? 'default' : 'tertiary'}>
                      {value || NOTES_PLACEHOLDERS[type]}
                    </Typography>
                  </TouchableOpacity>

                  <NoteModal
                    type={type === 'INVITE' ? 'noteToGuests' : 'noteToFriend'}
                    onClose={() => setModalType('')}
                    visible={modalType === 'note'}
                    note={value}
                    onChange={onChange}
                  />
                </>
              )}
            />
          </Container>
          <Container gap="small" style={styles.footer}>
            <Controller
              name="date"
              control={control}
              render={({ field: { value } }) => (
                <PrimaryButton
                  wrapperStyle={styles.button}
                  rightIcon={(props) => (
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
                rightIcon={(props) => (
                  <CloseIcon {...props} width={12} height={12} />
                )}>
                Cancel event
              </SecondaryButton>
            )}
          </Container>
        </ExtendedScrollView>
      )}

      <Controller
        name="eventIcon"
        control={control}
        render={({ field: { value, onChange } }) => (
          <InviteIconModal
            onClose={() => setModalType('')}
            activeIcon={value || InviteEventIcons.Occasions}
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
        onCloseParent={onClose}
        visible={modalType === 'cancel-event'}
        date={eventDate}
        id={id}
        type={eventType}
      />

      <ConfirmModal
        visible={notifyModalVisible}
        onClose={onNotifyDismiss}
        onSubmit={() => onNotifyChoice(true)}
        onSecondarySubmit={() => onNotifyChoice(false)}
        title=""
        subTitle="Do you want to notify your friends?"
        buttonTitle="Yes"
        secondaryButtonTitle="No, share silently"
        Icon={ExcitedFaceIcon}
      />
    </ActionSheetLayout>
  );
};
