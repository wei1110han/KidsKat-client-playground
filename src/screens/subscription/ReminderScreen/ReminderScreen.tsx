import React from 'react';
import { Modal, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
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
    isTrialEnded,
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
              {isTrialEnded ? (
                <Typography type="bodySemiBold" style={styles.textCenter}>
                  Your{' '}
                  <Typography color="pink" type="largeText">
                    Unlimited
                  </Typography>{' '}
                  free trial has ended.{'\n'}You’re now on our free{' '}
                  <Typography color="blue" type="largeText">
                    Basic
                  </Typography>{' '}
                  plan.
                </Typography>
              ) : (
                <Typography type="bodySemiBold" style={styles.textCenter}>
                  Your{' '}
                  <Typography color="pink" type="largeText">
                    Unlimited
                  </Typography>{' '}
                  free trial will end on{'\n'}
                  <Typography style={styles.underlineText}>
                    {endTrialDateFormatted}
                  </Typography>
                  .
                </Typography>
              )}
            </View>

            {!isTrialEnded && (
              <SubscriptionDivider price={subscription?.price} />
            )}
          </View>
          <View style={styles.footer}>
            <ColouredBackgroundButton onPress={onSubscribe} color="pink">
              Continue with Unlimited
            </ColouredBackgroundButton>
          </View>
        </Container>
      </SafeAreaView>

      <ToastLayout />
    </Modal>
  );
};
