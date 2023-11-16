import { EVENT_COLORS, EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import { Dispatch, SetStateAction, useState } from 'react';
import { Control, Controller } from 'react-hook-form';
import { useData } from './useData';
import {
  ActionSheetLayout,
  ConfirmModal,
  Container,
  DateTimePicker,
  IconButton,
  Input,
  MultilineInput,
  PrimaryButton,
  ShortChildCard,
  Typography,
} from '@/components';
import { View } from 'react-native';
import { styles } from './styles';
import { getNewArr } from '@/helpers';
import { ScrollView } from 'react-native-gesture-handler';
import { FriendPickerModal } from './component';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import PlusIcon from '@/assets/icons/plus.svg';
import CloseIcon from '@/assets/icons/close.svg';
import palette from '@/themes/palettes/light.palette';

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
}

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
}: Props) => {
  const [isOpened, setIsOpened] = useState(false);

  const { children } = useData();

  const typedType = type as Event.Types;
  const Icon = EVENT_ICONS[typedType];

  return (
    <ActionSheetLayout
      isLoading={isLoading}
      visible={visible}
      onClose={onClose}
      leftIcon={Icon}
      titleColor={EVENT_COLORS[typedType]}
      title={EVENT_TITLES[typedType]}>
      <ScrollView>
        <Container gap="small">
          <Controller
            control={control}
            name="date"
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <DateTimePicker
                error={error?.message}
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
                placeholder="My place: Current address"
                onChangeText={onChange}
              />
            )}
          />
          {type === 'OPEN_HOUSE' && (
            <View style={styles.capacityWrapper}>
              <Typography
                style={styles.capacityTitle}
                color="tertiary"
                type="footnote">
                Max number of guests
              </Typography>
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
          )}

          <View style={styles.childrenWrapper}>
            <Typography color="tertiary" type="footnote">
              From
            </Typography>

            <Controller
              control={control}
              name="hostKids"
              render={({ field: { onChange, value } }) => (
                <View style={styles.children}>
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
                </View>
              )}
            />
          </View>

          <View style={styles.childrenWrapper}>
            <Typography color="tertiary" type="footnote">
              To
            </Typography>

            <Controller
              control={control}
              name="guestKids"
              render={({ field: { onChange, value } }) => (
                <>
                  <ScrollView
                    horizontal
                    contentContainerStyle={styles.receivers}>
                    <IconButton padding={0} onPress={() => setIsOpened(true)}>
                      <PlusIcon color={palette.text.tertiary} />
                    </IconButton>

                    {value.map(child => (
                      <View key={child.id} style={styles.receiver}>
                        <ShortChildCard
                          child={child}
                          isActive
                          onPress={() =>
                            onChange(
                              getNewArr({
                                entities: value,
                                entity: child,
                                key: 'id',
                              }),
                            )
                          }
                        />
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
                    visible={isOpened}
                    onClose={() => setIsOpened(false)}
                    onChange={onChange}
                    value={value}
                  />
                </>
              )}
            />
          </View>
          <Controller
            control={control}
            name="note"
            render={({ field: { value, onChange }, fieldState: { error } }) => (
              <MultilineInput
                value={`${value}`}
                error={error?.message}
                placeholder="Short note: Bring your sticker book"
                onChangeText={onChange}
              />
            )}
          />

          <PrimaryButton
            rightIcon={props => (
              <CheckMarkIcon {...props} height={15} width={15} />
            )}
            disabled={!isValid}
            onPress={onSubmit}>
            Save
          </PrimaryButton>
        </Container>
      </ScrollView>

      <ConfirmModal
        visible={confirmModalState?.visible || false}
        onClose={() => setConfirmModalState(undefined)}
        onSubmit={confirmModalState?.onSubmit}
        title="Want to update the event?"
        subTitle="Rescheduling to a different date will cancel this event and create a new one."
      />
    </ActionSheetLayout>
  );
};
