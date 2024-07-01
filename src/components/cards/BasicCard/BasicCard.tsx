import { Typography } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { View } from 'react-native';
import { getStyles } from './styles';

interface Props {
  isCurrent?: boolean;
  isChangeButton?: boolean;
}

export const BasicCard = ({
  isCurrent = false,
  isChangeButton = false,
}: Props) => {
  const styles = getStyles(isChangeButton);

  return (
    <View style={styles.wrapper}>
      <View style={styles.basicWrapper}>
        <Typography color="blue" type="largeText">
          Basic
        </Typography>
        <Typography type="smallCaption">free</Typography>
      </View>
      <Typography type="bodySemiBold" style={styles.basic}>
        You can create 1 event per month No limit to reply to friends’ events
      </Typography>
      <View style={styles.footer}>
        {isChangeButton ? (
          <PrimaryButton style={styles.btn} onPress={() => {}}>
            Change to Basic
          </PrimaryButton>
        ) : (
          <Typography
            color="blue"
            type="footnoteMedium"
            style={styles.basicText}>
            {isCurrent
              ? 'This is your current plan'
              : 'Default plan after unsubscribe'}
          </Typography>
        )}
      </View>
    </View>
  );
};
