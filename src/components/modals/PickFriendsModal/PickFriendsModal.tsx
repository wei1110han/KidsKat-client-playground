import { Container } from '@/components/base';
import { ActionSheetLayout } from '@/components/layouts';
import { FamilySelect } from '@/components/selects';
import { PrimaryButton } from '@/components/buttons';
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

  title: string;
  single?: boolean;
}

export const PickFriendsModal = ({
  onClose,
  visible,
  onChange,
  value,
  title,
  single,
}: Props) => {
  const [children, setChildren] = useState<Child.Item[]>([]);
  const { items, isLoading } = useData();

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

  const onSingleSubmit = (child: Child.Item) => {
    onChange([child]);
    // onClose();
  };

  return (
    <ActionSheetLayout
      isLoading={isLoading}
      visible={visible}
      onClose={onClose}
      title={title}>
      <FlatList
        style={styles.list}
        data={items}
        contentContainerStyle={styles.listContainer}
        keyExtractor={({ id }) => `${id}`}
        renderItem={({ item }) => (
          <FamilySelect
            selected={children}
            onPress={child =>
              single
                ? onSingleSubmit(child)
                : setChildren(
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

      {!single && (
        <Container gap="small" style={styles.footer}>
          <PrimaryButton
            rightIcon={props => <SaveIcon {...props} height={15} width={15} />}
            onPress={onSubmit}>
            Save
          </PrimaryButton>
        </Container>
      )}
    </ActionSheetLayout>
  );
};
