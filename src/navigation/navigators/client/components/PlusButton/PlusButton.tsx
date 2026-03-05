import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { TouchableOpacity, View } from 'react-native';
import { styles } from './styles';

import PlusIcon from '@/assets/icons/plus.svg';
import palette from '@/themes/palettes/light.palette';
import { EventFormModal, GetUnlimitedModal } from '@/components';
import { useSelector } from 'react-redux';
import { userSelectors } from '@/bus/user';
import { useModalState, useSubscription } from '@/hooks';
import { appSelectors } from '@/bus/app';
import { showToast } from '@/helpers';
import { OPACITY } from '@/constants';

interface Props extends BottomTabBarButtonProps {}

export const PlusButton = ({ children, ...rest }: Props) => {
  const [isOpened, setIsOpened] = useModalState<boolean>({
    defaultValue: false,
    close: () => false,
  });

  const user = useSelector(userSelectors.getMe);
  const { isSubscribed, isTrial } = useSubscription();
  const isAPIConnected = useSelector(appSelectors.getIsAPIConnected);

  const onOpen = () => {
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

  const isRestricted = isSubscribed || isTrial || (user?.eventsCount || 0) < 1;

  return (
    <>
      <TouchableOpacity
        {...rest}
        onPress={onOpen}
        activeOpacity={OPACITY.ACTIVE}
        style={[rest.style, styles.wrapper]}>
        <View style={styles.content}>
          <PlusIcon color={palette.colors.black} />
        </View>
      </TouchableOpacity>
      {isRestricted ? (
        <EventFormModal onClose={() => setIsOpened(false)} visible={isOpened} />
      ) : (
        <GetUnlimitedModal
          visible={isOpened}
          onClose={() => {
            setIsOpened(false);
          }}
        />
      )}
    </>
  );
};
