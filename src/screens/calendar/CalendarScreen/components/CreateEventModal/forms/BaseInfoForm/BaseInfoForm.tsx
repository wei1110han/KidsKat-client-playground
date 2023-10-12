import { EVENT_COLORS, EVENT_ICONS, EVENT_TITLES, Event } from '@/bus/event';
import {
  DateTimePicker,
  Container,
  Typography,
  Input,
  ActionSheetLayout,
  PrimaryButton,
  ShortChildCard,
  IconButton,
} from '@/components';
import { Control, Controller } from 'react-hook-form';
import { FlatList, View } from 'react-native';
import { styles } from './styles';

import CheckMarkIcon from '@/assets/icons/check-mark.svg';
import PlusIcon from '@/assets/icons/plus.svg';

import { useData } from './useData';
import palette from '@/themes/palettes/light.palette';

interface Props {
  visible: boolean;
  onClose: () => void;
  control: Control<Event.Form>;
  type: Event.EventTypes | '';
}

const getNewArray = (ids: number[], id: number) => {
  const index = ids.findIndex(_id => _id === id);

  if (index === -1) {
    return [...ids, id];
  }

  return [...ids.slice(0, index), ...ids.slice(index + 1)];
};

export const BaseInfoForm = ({ visible, onClose, control, type }: Props) => {
  const { children } = useData();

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

        <View style={styles.childrenWrapper}>
          <Typography color="tertiary" type="footnote">
            From
          </Typography>

          <Controller
            control={control}
            name="senders"
            render={({ field: { onChange, value } }) => (
              <View style={styles.children}>
                {children.map(child => (
                  <ShortChildCard
                    key={child.id}
                    child={child}
                    isActive={value.includes(child.id)}
                    onPress={() => onChange(getNewArray(value, child.id))}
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

          <FlatList
            horizontal
            data={[null]}
            renderItem={() => (
              <>
                <IconButton padding={0}>
                  <PlusIcon color={palette.text.tertiary} />
                </IconButton>
              </>
            )}
          />

          {/* <Controller
            control={control}
            name="senders"
            render={({ field: { onChange, value } }) => (
              <View style={styles.children}>
                {children.map(child => (
                  <ShortChildCard
                    key={child.id}
                    child={child}
                    isActive={value.includes(child.id)}
                    onPress={() => onChange(getNewArray(value, child.id))}
                  />
                ))}
              </View>
            )}
          /> */}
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

        <PrimaryButton
          rightIcon={props => (
            <CheckMarkIcon {...props} height={15} width={15} />
          )}
          onPress={() => {}}>
          Save
        </PrimaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
