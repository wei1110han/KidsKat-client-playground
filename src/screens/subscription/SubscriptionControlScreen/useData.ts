import { useSubscription } from '@/hooks';
import { Routes } from '@/navigation/helpers/Routes';
import { ProfileScreenProps } from '@/navigation/navigators/client/navigators';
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

  const navigation =
    useNavigation<
      ProfileScreenProps<Routes.SUBSCRIPTION_CONTROL>['navigation']
    >();

  const _onSubscribe = async () => {
    console.log(isSubscribed);

    if (isSubscribed) {
      return navigation.navigate(Routes.FINISH_SUBSCRIPTION);
    }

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
