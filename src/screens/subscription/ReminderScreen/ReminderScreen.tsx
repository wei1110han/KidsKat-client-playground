import React from 'react';
import { Modal, SafeAreaView, View } from 'react-native';
import { styles } from './styles';
import {
  ColouredBackgroundButton,
  Container,
  Header,
  IconButton,
  Typography,
  SubscriptionDivider,
} from '@/components';
import CloseIcon from '@/assets/icons/close.svg';
import Icon from './assets/icon.svg';
import palette from '@/themes/palettes/light.palette';
import { useData } from './useData';
import { ToastLayout } from '@/layouts';

export const ReminderScreen = () => {
  const {
    isOpened,
    subscription,
    onSubscribe,
    onClose,
    endTrialDateFormatted,
  } = useData();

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
                <Typography style={styles.underlineText}>
                  {endTrialDateFormatted}
                </Typography>
                .
              </Typography>
            </View>

            <SubscriptionDivider price={subscription?.price} />
          </View>
          <View style={styles.footer}>
            <ColouredBackgroundButton onPress={onSubscribe} color="pink">
              Continue with “Unlimited”
            </ColouredBackgroundButton>
          </View>
        </Container>
      </SafeAreaView>

      <ToastLayout />
    </Modal>
  );
};
