import React from 'react';
import { Modal, SafeAreaView, View } from 'react-native';
import { styles } from './styles';
import {
  ColouredBackgroundButton,
  Container,
  Header,
  IconButton,
  Typography,
} from '@/components';
import CloseIcon from '@/assets/icons/close.svg';
import Icon from './assets/icon.svg';
import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { useMemo } from 'react';
import { format } from 'date-fns';
import { ToastLayout } from '@/layouts';
import { SubscriptionDivider } from '@/components/base/SubscriptionDivider';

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
            Reminder
          </Typography>

          <View style={styles.content}>
            <Icon />
            <View style={styles.text}>
              <Typography type="bodySemiBold">
                <Typography color="pink" type="largeText">
                  Unlimited
                </Typography>{' '}
                free trial ends on{' '}
                <Typography style={styles.underlineText}>{endDate}</Typography>.
              </Typography>
            </View>

            <SubscriptionDivider price={subscription?.price} />
          </View>
          <View style={styles.footer}>
            <ColouredBackgroundButton
              onPress={onSubscribe}
              text={'Continue with “Unlimited”'}
              color="pink"
            />
          </View>
        </Container>
      </SafeAreaView>

      <ToastLayout />
    </Modal>
  );
};
