import { Container, Header, IconButton, Typography } from '@/components';
import { SafeAreaView, View } from 'react-native';

import PlusIcon from '@/assets/icons/plus.svg';
import EditIcon from '@/assets/icons/edit.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';
import { useEffect } from 'react';
import { generateCalendarDays } from '../helpers';
import { Slide, Slider } from './components';
import { useData } from './useData';
import { CreateEventModal } from './components/CreateEventModal';

export const CalendarScreen = () => {
  const { isOpenedCreatingModal, setIsOpenedCreatingModal } = useData();

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          rightIcon={
            <IconButton
              padding={0}
              onPress={() => setIsOpenedCreatingModal(true)}>
              <PlusIcon color={palette.text.default} />
            </IconButton>
          }>
          Calendar
        </Header>
      </Container>
      <View style={styles.content}>
        <Slider />
      </View>

      <Container style={styles.footer}>
        <EditIcon color={palette.text.default} />
        <Typography type="footnote">Event hosted by you</Typography>
      </Container>

      <CreateEventModal
        visible={isOpenedCreatingModal}
        onClose={() => setIsOpenedCreatingModal(false)}
      />
    </SafeAreaView>
  );
};
