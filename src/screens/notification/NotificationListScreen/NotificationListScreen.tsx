import {
  ConfirmModal,
  Container,
  EventDetailModal,
  EventHostsModal,
  Header,
  IconButton,
  Loader,
  NotificationCard,
  TertiaryButton,
  Typography,
} from '@/components';
import {
  FlatList,
  SafeAreaView,
  View,
  useWindowDimensions,
} from 'react-native';

import BackArrowIcon from '@/assets/icons/back-arrow.svg';
import TrashIcon from '@/assets/icons/trash.svg';
import EmptyIcon from './assets/icon.svg';

import palette from '@/themes/palettes/light.palette';
import { ClientScreenProps } from '@/navigation/navigators/client';
import { Routes } from '@/navigation';
import { useData } from './useData';
import { getStyles } from './styles';
import { useState } from 'react';
import { Child } from '@/bus/child';

export const NotificationListScreen = ({
  navigation,
}: ClientScreenProps<Routes.NOTIFICATION_LIST>) => {
  const [isOpenedWarning, setIsOpenedWarning] = useState(false);
  const [detailId, setDetailId] = useState(0);
  const [children, setChildren] = useState<Child.Item[] | null>(null);

  const { isLoading, items, onClearAll, onRemove } = useData();

  const { height } = useWindowDimensions();
  const styles = getStyles(height);

  return (
    <SafeAreaView style={styles.wrapper}>
      <Container gap="small">
        <Header
          leftIcon={
            <IconButton onPress={navigation.goBack}>
              <BackArrowIcon color={palette.text.default} />
            </IconButton>
          }
          rightIcon={
            <TertiaryButton
              rightIcon={TrashIcon}
              onPress={() => setIsOpenedWarning(true)}
              size="small">
              Clear all
            </TertiaryButton>
          }>
          Notifications
        </Header>
      </Container>

      <FlatList
        style={styles.list}
        contentContainerStyle={styles.listContainer}
        data={items}
        keyExtractor={({ id }) => `${id}`}
        showsVerticalScrollIndicator={false}
        ListEmptyComponent={
          !isLoading ? (
            <View style={styles.empty}>
              <EmptyIcon />
              <Typography color="tertiary" type="footnote">
                Waiting for new announces.
              </Typography>
            </View>
          ) : null
        }
        renderItem={({ item }) => (
          <NotificationCard
            notification={item}
            onPressOnEvent={() => item.event && setDetailId(item.event.id)}
            onRemove={() => onRemove(item.id)}
            onOpenFullChildrenList={children => setChildren(children)}
          />
        )}
      />

      <Loader visible={isLoading} />
      <ConfirmModal
        visible={isOpenedWarning}
        onClose={() => setIsOpenedWarning(false)}
        onSubmit={onClearAll}
        title="Clear all notifications?"
      />
      <EventDetailModal
        visible={!!detailId}
        id={detailId}
        onClose={() => setDetailId(0)}
      />
      <EventHostsModal
        visible={!!children}
        onClose={() => setChildren(null)}
        kids={children || []}
      />
    </SafeAreaView>
  );
};
