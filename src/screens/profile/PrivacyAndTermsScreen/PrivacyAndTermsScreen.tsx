import { Container, Header, IconButton, Typography } from '@/components';

import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';
import palette from '@/themes/palettes/light.palette';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import { styles } from './styles';
import { Routes } from '@/navigation/helpers/Routes';

export const PrivacyAndTermsScreen = ({
  navigation,
}: ProfileScreenProps<Routes.PRIVACY_AND_TERMS>) => {
  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }>
          Privacy and Terms
        </Header>
      </Container>
      <Container isMargin style={styles.content}>
        <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
          <Container gap="small">
            <Typography>
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Distinctio amet nostrum quo nesciunt, asperiores culpa. Officiis
              voluptatem, optio facere possimus esse expedita aspernatur,
              necessitatibus explicabo, odio deserunt cumque illum aperiam.
              {'\n'}
              {'\n'}
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Distinctio amet nostrum quo nesciunt, asperiores culpa. Officiis
              voluptatem, optio facere possimus esse expedita aspernatur,
              necessitatibus explicabo, odio deserunt cumque illum aperiam.
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Distinctio amet nostrum quo nesciunt, asperiores culpa. Officiis
              voluptatem, optio facere possimus esse expedita aspernatur,
              necessitatibus explicabo, odio deserunt cumque illum aperiam.
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Distinctio amet nostrum quo nesciunt, asperiores culpa. Officiis
              voluptatem, optio facere possimus esse expedita aspernatur,
              necessitatibus explicabo, odio deserunt cumque illum aperiam.
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Distinctio amet nostrum quo nesciunt, asperiores culpa. Officiis
              voluptatem, optio facere possimus esse expedita aspernatur,
              necessitatibus explicabo, odio deserunt cumque illum aperiam.
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Distinctio amet nostrum quo nesciunt, asperiores culpa. Officiis
              voluptatem, optio facere possimus esse expedita aspernatur,
              necessitatibus explicabo, odio deserunt cumque illum aperiam.
            </Typography>
          </Container>
        </ScrollView>
      </Container>
    </SafeAreaView>
  );
};
