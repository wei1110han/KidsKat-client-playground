import { View } from 'react-native';
import { ActionSheetLayout } from '@/components/layouts';
import { Container, Typography } from '@/components/base';
import GroupStarIcon from '@/assets/icons/group-star.svg';
import PasswordSquareIcon from '@/assets/icons/password-square.svg';
import ProfileAcceptedIcon from '@/assets/icons/profile-accepted.svg';
import { styles } from './styles';

interface Props {
  visible: boolean;
  onClose: () => void;
}

export const HintModal = ({ onClose, visible }: Props) => (
  <ActionSheetLayout
    title="How group works?"
    onClose={onClose}
    visible={visible}>
    <Container gap="small" style={styles.content}>
      <View style={styles.block}>
        <Typography type="headlineLower">
          Share a group code with all the parents in your kid’s class to easily
          connect and send playdate and party invites!
        </Typography>
      </View>
      <View style={styles.block}>
        <View style={styles.blockIcon}>
          <GroupStarIcon height={26} width={26} />
        </View>
        <Typography
          type="headlineLower"
          style={styles.blockText}
          color="secondary">
          A
          <Typography type="footnoteBold2" color="secondary">
            {' group code '}
          </Typography>
          allows multiple accounts to connect with each other without the need
          to send requests one by one.
        </Typography>
      </View>
      <View style={styles.block}>
        <View style={styles.blockIcon}>
          <PasswordSquareIcon height={24} width={24} />
        </View>
        <Typography
          type="headlineLower"
          style={styles.blockText}
          color="secondary">
          The group is secured with a
          <Typography type="footnoteBold2" color="secondary">
            {' pass code'}
          </Typography>
          , which the group owner can change if needed.
        </Typography>
      </View>
      <View style={styles.block}>
        <View style={styles.blockIcon}>
          <ProfileAcceptedIcon height={24} width={24} />
        </View>
        <Typography
          type="headlineLower"
          style={styles.blockText}
          color="secondary">
          Joining the group with the
          <Typography type="footnoteBold2" color="secondary">
            {' correct pass code '}
          </Typography>
          connects you with all current and future group members.
        </Typography>
      </View>
    </Container>
  </ActionSheetLayout>
);
