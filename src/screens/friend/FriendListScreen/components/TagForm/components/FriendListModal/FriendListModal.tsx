import {
  ActionSheetLayout,
  Container,
  FamilySelect,
  PrimaryButton,
} from '@/components';
import { useData } from './useData';
import {
  FlatList,
  SafeAreaView,
  View,
  useWindowDimensions,
} from 'react-native';

import SaveIcon from '@/assets/icons/check-mark.svg';
import { getStyles } from './styles';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { Child } from '@/bus/child';

interface Props {
  visible: boolean;
  onClose: () => void;

  value: Child.Item[];
  onChange: (children: Child.Item[]) => void;
}

const getNewArray = (children: Child.Item[], child: Child.Item) => {
  const index = children.findIndex(({ id }) => id === child.id);

  if (index === -1) {
    return [...children, child];
  }

  return [...children.slice(0, index), ...children.slice(index + 1)];
};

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
            onPress={child => setChildren(getNewArray(children, child))}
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
