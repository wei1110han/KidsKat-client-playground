import {
  Container,
  Header,
  IconButton,
  Typography,
  EventFormModal,
  TypeSelectors,
} from '@/components';
import { SafeAreaView, View } from 'react-native';

import PlusIcon from '@/assets/icons/plus.svg';
import EditIcon from '@/assets/icons/edit.svg';

import palette from '@/themes/palettes/light.palette';
import { styles } from './styles';

import { Slider } from './components';
import { useData } from './useData';
import { useState } from 'react';

export const CalendarScreen = () => {
  const [isOpenedCreatingModal, setIsOpenedCreatingModal] = useState(false);

  const { kids, selectedChild, setSelectedChild } = useData();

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
      <Container gap="small">
        <TypeSelectors
          options={kids}
          titleKey="name"
          selected={selectedChild}
          onSelect={item => {
            if (item.id === -1) return;

            setSelectedChild(item);
          }}
          idKey="id"
        />
      </Container>

      <View style={styles.content}>
        <Slider />
      </View>

      <Container style={styles.footer}>
        <EditIcon color={palette.text.default} />
        <Typography type="footnote">Event hosted by you</Typography>
      </Container>

      <EventFormModal
        visible={isOpenedCreatingModal}
        onClose={() => setIsOpenedCreatingModal(false)}
      />
    </SafeAreaView>
  );
};
