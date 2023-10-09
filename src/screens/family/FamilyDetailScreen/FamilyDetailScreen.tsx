import { Container, Header, IconButton } from '@/components';
import { Routes } from '@/navigation';
import { FamilyScreenProps } from '@/navigation/navigators/client/navigators';
import { SafeAreaView } from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import MembersIcon from '@/assets/icons/friends.svg';

import palette from '@/themes/palettes/light.palette';

interface Props extends FamilyScreenProps<Routes.FAMILY_DETAIL> {
  id: number;
}

export const FamilyDetailScreen = ({ id }: Props) => {
  return (
    <SafeAreaView>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }
          rightIcon={
            !id && (
              <IconButton padding={4}>
                <MembersIcon />
              </IconButton>
            )
          }>
          {id ? null : 'Profile'}
        </Header>
      </Container>
    </SafeAreaView>
  );
};
