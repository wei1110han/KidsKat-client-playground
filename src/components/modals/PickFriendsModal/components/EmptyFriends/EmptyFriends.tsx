import { FC } from 'react';
import { View } from 'react-native';
import ExcitedFaceIcon from '@/assets/icons/toast/excited-face.svg';
import LeftIcon from '@/assets/icons/left-down-arrow.svg';
import SaveIcon from '@/assets/icons/check-mark.svg';
import { Container, Typography } from '@/components/base';
import { PrimaryButton } from '@/components/buttons';
import { ContentViewMode } from '../../useData';
import { styles } from './styles';

interface Props {
  isSavedEmails: boolean;
  onSwitchMode: (mode: ContentViewMode) => void;
  onSubmit: () => void;
}

export const EmptyFriends: FC<Props> = ({
  isSavedEmails,
  onSwitchMode,
  onSubmit,
}) => (
  <View style={styles.container}>
    <ExcitedFaceIcon />
    <Typography style={styles.textTitle} type="footnote" color="secondary">
      {'No friends yet.\n'} No worries, you can:
    </Typography>
    <LeftIcon />
    <Container gap="small" style={styles.emptyButtons}>
      <PrimaryButton
        wrapperStyle={[styles.button, !isSavedEmails && styles.buttonPadding]}
        onPress={() => onSwitchMode(ContentViewMode.EMAILS_MODE)}>
        <Typography type="caption" color="blue">
          + guest with email
        </Typography>
      </PrimaryButton>
      {isSavedEmails && (
        <PrimaryButton
          wrapperStyle={styles.button}
          onPress={onSubmit}
          rightIcon={props => <SaveIcon {...props} height={15} width={15} />}>
          <Typography type="caption">Save emails</Typography>
        </PrimaryButton>
      )}
    </Container>
  </View>
);
