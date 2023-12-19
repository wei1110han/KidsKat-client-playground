import { onboardingSelectors } from '@/bus/onboarding';
import { userSelectors } from '@/bus/user';
import { useSelector } from 'react-redux';

export const useData = () => {
  const user = useSelector(userSelectors.getMe);
  const wasOnBoarded = useSelector(
    onboardingSelectors.getWasOnBoarded(user?.id || 0),
  );

  return { user, wasOnBoarded };
};
