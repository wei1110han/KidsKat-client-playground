import {
  ActionSheetLayout,
  Container,
  MenuCard,
  PersonCard,
  Typography,
} from '@/components';
import { ScrollView, View } from 'react-native';
import { styles } from './styles';
import { useData } from './useData';
import { Dispatch, SetStateAction } from 'react';

interface Props {
  isOpened: boolean;
  onClose: () => void;

  onOpenFamilyDetail: () => void;
  onOpenSettings: () => void;

  childId: number | null;
  setChildId: Dispatch<SetStateAction<number | null>>;
}

export const ProfileMenuModal = ({
  isOpened,
  onClose,
  onOpenSettings,
  onOpenFamilyDetail,
  childId,
  setChildId,
}: Props) => {
  const { children } = useData();

  const onOpen = (callback: () => void) => () => {
    callback();
    onClose();
  };

  return (
    <ActionSheetLayout
      onClose={onClose}
      visible={isOpened}
      title="Show events for">
      <ScrollView>
        <Container gap="small">
          <View style={styles.section}>
            <PersonCard
              person={{ title: 'Family' }}
              isActive={childId === null}
              onPress={() => setChildId(null)}
            />
            {children.map(child => (
              <PersonCard
                key={child.id}
                person={{
                  title: child.name,
                  avatar: {
                    type: child.type,
                    variant: child.avatar,
                  },
                }}
                isActive={child.id === childId}
                onPress={() => setChildId(child.id)}
              />
            ))}
          </View>

          <View style={styles.section}>
            <Typography style={styles.title} type="subHeadlineSemiBold">
              Account
            </Typography>
            <MenuCard title="Profile" onPress={onOpen(onOpenFamilyDetail)} />
            <MenuCard title="Settings" onPress={onOpen(onOpenSettings)} />
          </View>
        </Container>
      </ScrollView>
    </ActionSheetLayout>
  );
};
