import { Child } from '@/bus/child';
import { ChildCard, Container, FamilyCard } from '@/components';
import { Routes } from '@/navigation/helpers/Routes';
import { FamilyGroupCard } from '../FamilyGroupCard';
import { FriendStackParamList } from '@/navigation/navigators/client/navigators';
import { StackNavigationProp } from '@react-navigation/stack';

interface SelectedItem {
  id: number | null;
  type: 'tag' | 'group' | null;
}

interface Props {
  item: any;
  selectedItem: SelectedItem | null;
  navigation: StackNavigationProp<FriendStackParamList, Routes.FRIEND_LIST>;
  setFamilyId: (id: number) => void;
  myFamilyId?: number;
  ownerId?: number | null;
}

export const RenderItem = ({
  item,
  selectedItem,
  navigation,
  setFamilyId,
  ownerId,
  myFamilyId,
}: Props) => {
  if (selectedItem?.type === 'tag') {
    return (
      <Container gap="small">
        <ChildCard
          onPress={() =>
            navigation.navigate(Routes.FAMILY_NAVIGATOR, {
              id: (item as unknown as Child.Item)?.familyId || 0,
            })
          }
          child={item as unknown as Child.Item}
          isGoNext
        />
      </Container>
    );
  } else if (selectedItem?.type === 'group') {
    return (
      <Container gap="small">
        <FamilyGroupCard
          isMe={myFamilyId === item.id}
          family={item}
          onPress={() => setFamilyId(item.id || 0)}
          ownerId={ownerId}
        />
      </Container>
    );
  } else {
    return (
      <FamilyCard
        onPress={() =>
          navigation.navigate(Routes.FAMILY_NAVIGATOR, { id: item.id })
        }
        onAdd={() => {}}
        family={item}
      />
    );
  }
};
