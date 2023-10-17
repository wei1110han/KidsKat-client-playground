import {
  ActionSheetLayout,
  Container,
  FamilySelect,
  PrimaryButton,
} from '@/components';
import { useData } from './useData';
import { FlatList, useWindowDimensions } from 'react-native';

import SaveIcon from '@/assets/icons/check-mark.svg';
import { getStyles } from './styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { Child } from '@/bus/child';
import { getNewArr } from '@/helpers';

interface Props {
  visible: boolean;
  onClose: () => void;

  value: Child.Item[];
  onChange: (children: Child.Item[]) => void;
}

export const FriendListModal = ({
  onClose,
  visible,
  onChange,
  value,
}: Props) => {
  const [children, setChildren] = useState<Child.Item[]>([]);
  const { items } = useData();

  const insets = useSafeAreaInsets();
  const { height } = useWindowDimensions();

  const styles = getStyles({ ...insets, height });

  useEffect(() => {
    if (visible) {
      setChildren(value);
    }
  }, [visible]);

  const onSubmit = () => {
    onChange(children);
    onClose();
  };

  return (
    <ActionSheetLayout visible={visible} onClose={onClose} title="Tag friends">
      <FlatList
        style={styles.list}
        data={items}
        contentContainerStyle={styles.listContainer}
        keyExtractor={({ id }) => `${id}`}
        renderItem={({ item }) => (
          <FamilySelect
            selected={children}
            onPress={child =>
              setChildren(
                getNewArr({
                  entities: children,
                  entity: child,
                  key: 'id',
                }),
              )
            }
            family={item}
          />
        )}
      />

      <Container gap="small" style={styles.footer}>
        <PrimaryButton
          rightIcon={props => <SaveIcon {...props} height={15} width={15} />}
          onPress={onSubmit}>
          Save
        </PrimaryButton>
      </Container>
    </ActionSheetLayout>
  );
};
