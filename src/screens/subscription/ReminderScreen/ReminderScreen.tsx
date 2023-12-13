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

export const ReminderScreen = () => {
  const { family, isOpened, subscription, onSubscribe, onClose, isBlocked } =
    useData();

  const endDate = useMemo(() => {
    if (!family) return 'Unknown';

    const endDate = addMonths(new Date(family.createdAt), 6);

    return format(endDate, 'LLLL do yyyy');
  }, [family]);

  return (
    <Modal
      onRequestClose={onClose}
      transparent
      visible={isOpened}
      animationType="fade">
      <SafeAreaView style={styles.wrapper}>
        <Container style={styles.container} gap="small">
          {!isBlocked && (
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
          )}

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

            {!isBlocked && (
              <TertiaryButton onPress={onClose}>
                I'll do this later
              </TertiaryButton>
            )}
          </View>
        </Container>
      </SafeAreaView>

      <ToastLayout />
    </Modal>
  );
};
