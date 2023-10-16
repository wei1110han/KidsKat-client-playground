import { Tag } from '@/bus/tag';
import { useData } from './useData';
import {
  ActionSheetLayout,
  Container,
  Input,
  PrimaryButton,
  SecondaryButton,
} from '@/components';
import { ScrollView, View } from 'react-native';
import { Controller } from 'react-hook-form';
import { styles } from './styles';

import PlusIcon from '@/assets/icons/small-plus.svg';
import { FriendListModal } from './components';

interface Props {
  tag: Tag.Item | null;

  visible: boolean;
  onClose: () => void;
}

export const TagForm = ({ tag, onClose, visible }: Props) => {
  const { control, isOpenedFriendsModal, onSubmit, setIsOpenedFriendsModal } =
    useData({ tag, onClose, visible });

  return (
    <>
      <ActionSheetLayout visible={visible} onClose={onClose} title="Create tag">
        <ScrollView>
          <Container gap="small">
            <Controller
              name="name"
              control={control}
              render={({
                field: { onChange, value },
                fieldState: { error },
              }) => (
                <Input
                  onChangeText={onChange}
                  value={value}
                  error={error?.message}
                  placeholder="Example: Playground"
                />
              )}
            />

            <View style={styles.children}>
              <SecondaryButton
                rightIcon={PlusIcon}
                onPress={() => setIsOpenedFriendsModal(true)}>
                Tag friend
              </SecondaryButton>
            </View>
          </Container>
        </ScrollView>
        <Container gap="small">
          <View style={styles.footer}>
            <PrimaryButton onPress={() => {}}>Save</PrimaryButton>
          </View>
        </Container>

        <FriendListModal
          onClose={() => setIsOpenedFriendsModal(false)}
          visible={isOpenedFriendsModal}
        />
      </ActionSheetLayout>
    </>
  );
};
