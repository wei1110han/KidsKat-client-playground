import { Invite } from '@/bus/invite';
import { View } from 'react-native';
import { styles } from './styles';
import { Container, Typography } from '@/components/base';

import CloseIcon from '@/assets/icons/close.svg';
import CheckMarkIcon from '@/assets/icons/check-mark.svg';

import {
  IconButton,
  PrimaryButton,
  SecondaryButton,
} from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';

interface Props {
  invite: Invite.Item;
  onAccept: () => void;
  onDecline: () => void;
}

export const InviteCard = ({ invite, onAccept, onDecline }: Props) => {
  return (
    <Container isMargin gap="small" style={styles.wrapper}>
      <View style={styles.header}>
        <Typography type="subHeadlineSemiBold">
          {invite.familyNickname}
        </Typography>

        <Typography
          style={styles.subTitle}
          type="smallCaption"
          color="tertiary">
          Want to be your friend
        </Typography>
        <IconButton padding={6} onPress={onDecline}>
          <CloseIcon color={palette.text.hints} height={16} width={16} />
        </IconButton>
      </View>
      <Typography type="body">{invite.note}</Typography>
      <View style={styles.footer}>
        <PrimaryButton
          rightIcon={props => (
            <CheckMarkIcon {...props} height={16} width={16} />
          )}
          onPress={onAccept}
          wrapperStyle={styles.button}>
          Accept
        </PrimaryButton>
        <SecondaryButton
          rightIcon={props => <CloseIcon {...props} height={12} width={12} />}
          onPress={onDecline}
          wrapperStyle={styles.button}>
          Ignore
        </SecondaryButton>
      </View>
    </Container>
  );
};
