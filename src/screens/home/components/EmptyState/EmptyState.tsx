import {
  Container,
  EventFormModal,
  EventTypeButton,
  GetUnlimitedModal,
  Typography,
} from '@/components';
import { FC } from 'react';
import { HomeScreenTabs, ViewMode } from '../../constants';
import EmptyAnnouncementIcon from './assets/empty-announcement.svg';
import { getStyles } from './styles';
import { DESCRIPTIONS } from './constants';
import { useSelector } from 'react-redux';
import { appSelectors } from '@/bus/app';
import { userSelectors } from '@/bus/user';
import { useModalState, useSubscription } from '@/hooks';
import { showToast } from '@/helpers';

interface EmptyStateProps {
  viewMode: ViewMode;
  activeTab: HomeScreenTabs;
}

export const EmptyState: FC<EmptyStateProps> = ({ viewMode, activeTab }) => {
  const styles = getStyles();

  const [isOpened, setIsOpened] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });

  const user = useSelector(userSelectors.getMe);
  const { isSubscribed, isTrial } = useSubscription();
  const isAPIConnected = useSelector(appSelectors.getIsAPIConnected);

  const isRestricted = isSubscribed || isTrial || (user?.eventsCount || 0) < 1;

  const onPress = () => {
    if (isAPIConnected) {
      return setIsOpened(true);
    }

    showToast({
      type: 'error',
      title:
        "Oops! Something went wrong, probably because you're offline. Please try again later or contact us for assistance.",
      props: {
        icon: 'dog',
      },
    });
  };

  return (
    <>
      {viewMode === ViewMode.Friends ? (
        <Container gap="small" style={[styles.friendsState, styles.container]}>
          <EmptyAnnouncementIcon />
          <Typography type="footnote" color="tertiary">
            Waiting for new announces..
          </Typography>
        </Container>
      ) : (
        <Container style={[styles.mineState, styles.container]}>
          <Typography type="footnote" color="tertiary">
            {DESCRIPTIONS[activeTab]}
          </Typography>

          <EventTypeButton
            type={activeTab}
            style={styles.mineContainer}
            onPress={onPress}
          />
        </Container>
      )}

      {isRestricted ? (
        <EventFormModal
          onClose={() => setIsOpened(false)}
          visible={isOpened}
          initialType={activeTab}
        />
      ) : (
        <GetUnlimitedModal
          visible={isOpened}
          onClose={() => setIsOpened(false)}
        />
      )}
    </>
  );
};
