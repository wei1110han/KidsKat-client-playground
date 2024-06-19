import { EVENT_COLORS, EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import { Dispatch, SetStateAction, useState } from 'react';
import { Control, Controller, UseFormWatch } from 'react-hook-form';
import { useData } from './useData';
import { Container, Typography } from '@/components/base';
import { View } from 'react-native';
import { styles } from './styles';
import { getNewArr, groupKidsByFamily } from '@/helpers';
import { ScrollView } from 'react-native-gesture-handler';
import { FriendPickerModal, InviteIconModal } from './component';
import EditIcon from '@/assets/icons/pencil.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import CloseIcon from '@/assets/icons/close.svg';
import palette from '@/themes/palettes/light.palette';
import { ActionSheetLayout } from '@/components/layouts';
import { DateTimePicker } from '@/components/DateTimePicker';
import { Input, MultilineInput } from '@/components/inputs';
import { IconButton, PrimaryButton } from '@/components/buttons';
import { ShortChildCard } from '@/components/cards';
import { ConfirmModal } from '@/components/modals/ConfirmModal';
import moment from 'moment-timezone';
import { inviteIconKeyMap, INVITE_EVENT_ICONS } from '@/bus/event/constants';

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
  inviteIcon: number;
  watch: UseFormWatch<Event.Form>;
}

type ModalTypes =
  | 'friend-picker'
  | 'hints'
  | 'date-warning'
  | 'invite-icon-modal';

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
  inviteIcon,
  watch,
}: Props) => {
  const [modalType, setModalType] = useState<ModalTypes | ''>('');

  const { children } = useData();

  const typedType = type as Event.Types;

  const Icon =
    typedType === 'INVITE'
      ? INVITE_EVENT_ICONS[inviteIconKeyMap[watch('eventIcon') ?? inviteIcon]]
      : EVENT_ICONS[typedType];

  const _onSubmit =
    ({ date, endTime, startTime }: Event.Form['date']) =>
    () => {
      const isInThePast = (time: string) =>
        moment(`${moment(date).utc().format('YYYY-MM-DD')}T${time}`).diff(
          moment(),
        ) < 0;

      if (isInThePast(startTime) || isInThePast(endTime)) {
        return setModalType('date-warning');
      }

      onSubmit();
    };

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
          {/* {type === 'OPEN_HOUSE' && (
            <View style={styles.capacityWrapper}>
              <View style={styles.capacityTitle}>
                <Typography color="tertiary" type="footnote">
                  Max number of guests
                </Typography>
                <IconButton padding={4} onPress={() => setModalType('hints')}>
                  <InfoIcon height={13} width={13} />
                </IconButton>
              </View>

              <Controller
                control={control}
                name="capacity"
                render={({
                  field: { value, onChange },
                  fieldState: { error },
                }) => (
                  <Input
                    wrapperStyle={styles.capacityInput}
                    value={`${value}`}
                    error={error?.message}
                    placeholder="My place: Current address"
                    onChangeText={onChange}
                    keyboardType="number-pad"
                  />
                )}
              />
            </View>
          )} */}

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
                    To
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
            control={control}
            name="note"
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <MultilineInput
                value={`${value}`}
                error={error?.message}
                placeholder="Note from host"
                onChangeText={onChange}
                maxChars={500}
              />
            )}
          />

          <Controller
            name="date"
            control={control}
            render={({ field: { value } }) => (
              <PrimaryButton
                rightIcon={props => (
                  <CheckMarkIcon {...props} height={15} width={15} />
                )}
                disabled={!isValid}
                onPress={_onSubmit(value)}>
                Save
              </PrimaryButton>
            )}
          />
        </Container>
      </ScrollView>

      <Controller
        name="eventIcon"
        control={control}
        render={({ field: { value, onChange } }) => (
          <InviteIconModal
            onClose={() => setModalType('')}
            activeIcon={value ?? inviteIcon}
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
    </ActionSheetLayout>
  );
};
