import { SafeAreaView, useWindowDimensions, View } from 'react-native';

import { OnboardingMessage } from '@/components/onboarding/components';
import { PrimaryButton, Typography } from '@/components';
import ChevronIcon from '@/assets/icons/chevron.svg';
import { EVENT_ICONS, EVENT_TITLES } from '@/bus/event';
import { useData } from './useData';
import { getStyles } from './styles';

export const OnboardingScreen = () => {
  const { onStart } = useData();
  const { width } = useWindowDimensions();
  const styles = getStyles({ width });

  return (
    <SafeAreaView style={styles.wrapper}>
      <View style={styles.content}>
        <View style={styles.chat}>
          <OnboardingMessage avatarType="KID" avatar={8}>
            <Typography
              color="secondary"
              type="footnoteMedium"
              style={styles.message}>
              On KidsKat you can invite your friends using 3 different tones:
            </Typography>
          </OnboardingMessage>
        </View>
        <View>
          <View style={styles.eventBlock}>
            {EVENT_ICONS.INVITE}
            <Typography color="blue" type="bodyBold" style={styles.eventText}>
              {EVENT_TITLES.INVITE}
            </Typography>
          </View>
          <View style={[styles.eventBlock, styles.eventBlockRow]}>
            <View style={styles.eventBlockItems}>
              {EVENT_ICONS.OPEN_HOUSE}
              <Typography
                type="bodyBold"
                style={[styles.eventText, styles.openHouseColor]}>
                {EVENT_TITLES.OPEN_HOUSE}
              </Typography>
            </View>
            <View style={styles.eventBlockItems}>
              {EVENT_ICONS.HEADING_TO}
              <Typography
                type="bodyBold"
                style={[styles.eventText, styles.headingToColor]}>
                {EVENT_TITLES.HEADING_TO}
              </Typography>
            </View>
          </View>
        </View>
        <View style={styles.chat}>
          <OnboardingMessage avatarType="PET" avatar={1}>
            <View style={styles.messagesBlock}>
              <Typography
                color="secondary"
                type="footnoteMedium"
                style={styles.message}>
                Start and have fun!
              </Typography>
              <Typography
                color="secondary"
                type="footnoteMedium"
                style={styles.message}>
                Meow ~
              </Typography>
            </View>
          </OnboardingMessage>
        </View>
      </View>
      <View style={styles.footer}>
        <PrimaryButton
          rightIcon={props => <ChevronIcon {...props} height={16} width={16} />}
          onPress={onStart}>
          Start
        </PrimaryButton>
      </View>
    </SafeAreaView>
  );
};
