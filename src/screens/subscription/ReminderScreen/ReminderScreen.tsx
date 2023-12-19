import { Modal, SafeAreaView, View } from 'react-native';
import { styles } from './styles';
import {
  Container,
  Header,
  IconButton,
  PrimaryButton,
  TertiaryButton,
  Typography,
} from '@/components';

import CloseIcon from '@/assets/icons/close.svg';
import Icon from './assets/icon.svg';

import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { useMemo } from 'react';
import { addMonths, format } from 'date-fns';
import { ToastLayout } from '@/layouts';
import { removeTimezone } from '@/helpers';

export const ReminderScreen = () => {
  const { user, isOpened, subscription, onSubscribe, onClose } = useData();

  const endDate = useMemo(() => {
    if (!user?.family.subscription?.endOfTrial) return 'Unknown';

    return format(
      new Date(user.family.subscription?.endOfTrial),
      'LLLL do yyyy',
    );
  }, [user]);

  return (
    <Modal
      onRequestClose={onClose}
      transparent
      visible={isOpened}
      animationType="fade">
      <SafeAreaView style={styles.wrapper}>
        <Container style={styles.container} gap="small">
          <Header
            rightIcon={
              <IconButton padding={8} onPress={onClose}>
                <CloseIcon
                  color={palette.text.tertiary}
                  height={15}
                  width={15}
                />
              </IconButton>
            }
          />

          <Typography style={styles.title} type="mediumTitle">
            Subscription
          </Typography>
          <View style={styles.content}>
            <Icon />

            <View style={styles.text}>
              <Typography color="tertiary" type="smallCaption">
                Your <Typography type="smallCaption">free trial</Typography>{' '}
                will end on {endDate}.
              </Typography>
              <Typography color="tertiary" type="smallCaption">
                Continue for{' '}
                <Typography type="bodySemiBold">
                  ${subscription.price} / year?
                </Typography>
              </Typography>
            </View>
          </View>

          <View style={styles.footer}>
            <PrimaryButton onPress={onSubscribe}>Subscribe</PrimaryButton>

            <TertiaryButton onPress={onClose}>
              I'll do this later
            </TertiaryButton>
          </View>
        </Container>
      </SafeAreaView>

      <ToastLayout />
    </Modal>
  );
};
