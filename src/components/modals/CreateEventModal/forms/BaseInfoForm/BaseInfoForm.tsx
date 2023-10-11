import { EVENT_COLORS, EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import {
  DateTimePicker,
  Container,
  Typography,
  Input,
  ActionSheetLayout,
  // PrimaryButton,
} from '@/components';
import { Control, Controller } from 'react-hook-form';
import { View } from 'react-native';
import { styles } from './styles';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import { useData } from './useData';

interface Props {
  visible: boolean;
  onClose: () => void;
  control: Control<Event.Form>;
  type: Event.EventTypes | '';
}

export const BaseInfoForm = ({ visible, onClose, control, type }: Props) => {
  const { kids } = useData();

  const typedType = type as Event.EventTypes;
  const Icon = EVENT_ICONS[typedType];

  return (
    <ActionSheetLayout
      visible={visible}
      onClose={onClose}
      leftIcon={<Icon color={EVENT_COLORS[typedType]} />}
      titleColor={EVENT_COLORS[typedType]}
      title={EVENT_TITLES[typedType]}>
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
            render={({ field: { value, onChange }, fieldState: { error } }) => (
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

        <Controller
          control={control}
          name="note"
          render={({ field: { value, onChange }, fieldState: { error } }) => (
            <Input
              value={`${value}`}
              error={error?.message}
              placeholder="Short note: Bring your sticker book"
              onChangeText={onChange}
              keyboardType="number-pad"
            />
          )}
        />

        {/* <PrimaryButton
          rightIcon={props => (
            <CheckMarkIcon {...props} height={15} width={15} />
          )}
          onPress={() => {}}>
          Save
        </PrimaryButton> */}
      </Container>
    </ActionSheetLayout>
  );
};
