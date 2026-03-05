import { FC } from 'react';
import { View } from 'react-native';
import ExcitedFaceIcon from '@/assets/icons/toast/excited-face.svg';
import LeftIcon from '@/assets/icons/left-down-arrow.svg';
import SaveIcon from '@/assets/icons/check-mark.svg';
import MessageIcon from '@/assets/icons/message.svg';
import { Container, Typography } from '@/components/base';
import { PrimaryButton, SecondaryButton } from '@/components/buttons';
import { share } from '@/helpers';
import { styles } from './styles';

interface Props {
  isSavedEmails: boolean;
  addGuest: () => void;
  onSubmit: () => void;
  isInvite?: boolean;
}

export const EmptyFriends: FC<Props> = ({
  isSavedEmails,
  addGuest,
  onSubmit,
  isInvite,
}) => (
  <View style={styles.container}>
    <ExcitedFaceIcon />

    {isInvite ? (
      <>
        <Typography style={styles.textTitle} type="footnote" color="secondary">
          No friends yet.{'\n'} No worries, you can:
        </Typography>
        <LeftIcon />
        <Container gap="small" style={styles.emptyButtons}>
          <PrimaryButton
            wrapperStyle={[
              styles.button,
              !isSavedEmails && styles.buttonPadding,
            ]}
            onPress={addGuest}>
            <Typography type="caption" color="blue">
              Send this invite via email
            </Typography>
          </PrimaryButton>
          {isSavedEmails && (
            <PrimaryButton
              wrapperStyle={styles.button}
              onPress={onSubmit}
              rightIcon={(props) => (
                <SaveIcon {...props} height={15} width={15} />
              )}>
              <Typography type="caption">Save emails</Typography>
            </PrimaryButton>
          )}
        </Container>
      </>
    ) : (
      <>
        <Typography style={styles.textTitle} type="footnote" color="secondary">
          No friends yet.
        </Typography>
        <SecondaryButton
          wrapperStyle={styles.inviteButton}
          onPress={share}
          rightIcon={(props) => (
            <MessageIcon {...props} height={16} width={16} />
          )}>
          Invite friend to KidsKat
        </SecondaryButton>
      </>
    )}
  </View>
);
