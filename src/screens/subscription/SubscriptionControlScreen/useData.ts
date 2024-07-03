import { useSubscription } from '@/hooks';
import { useNavigation } from '@react-navigation/native';

export const useData = () => {
  const {
    endDateFormatted,
    endTrialDateFormatted,
    isSubscribed,
    isTrial,
    onSubscribe,
    subscription,
  } = useSubscription();

  const navigation = useNavigation();

  const _onSubscribe = async () => {
    if (await onSubscribe()) {
      navigation.goBack();
    }
  };

  return {
    endDateFormatted,
    endTrialDateFormatted,
    isSubscribed,
    isTrial,
    subscription,
    onSubscribe: _onSubscribe,
  };
};
