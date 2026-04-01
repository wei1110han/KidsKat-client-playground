import { BottomTabBarButtonProps } from '@react-navigation/bottom-tabs';
import { Pressable } from 'react-native';
import { ProfileMenuModal } from './components';
import { useData } from './useData';
import { HIT_SLOP } from '@/constants';
import {
  CopilotSteps,
  COPILOT_STEPS_ORDER,
  WalkthroughableView,
} from '@/components';
import { CopilotStep } from 'react-native-copilot';
import { styles } from './styles';

export const MenuButton = ({
  children,
  style,
  ...rest
}: BottomTabBarButtonProps) => {
  const {
    isOpened,
    openModal,
    closeModal,
    handleOpenFriends,
    handleOpenFamilyDetail,
    handleOpenSettings,
  } = useData();

  return (
    <CopilotStep
      name={CopilotSteps.MENU}
      text={CopilotSteps.MENU}
      order={COPILOT_STEPS_ORDER[CopilotSteps.MENU]}>
      <WalkthroughableView style={styles.wrapper}>
        <Pressable
          style={style}
          onPress={openModal}
          hitSlop={rest.accessibilityState?.selected ? undefined : HIT_SLOP}>
          {children}
        </Pressable>
        <ProfileMenuModal
          onOpenFriends={handleOpenFriends}
          onOpenFamilyDetail={handleOpenFamilyDetail}
          onOpenSettings={handleOpenSettings}
          isOpened={isOpened}
          onClose={closeModal}
        />
      </WalkthroughableView>
    </CopilotStep>
  );
};
