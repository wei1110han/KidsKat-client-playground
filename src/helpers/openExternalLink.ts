import { Linking } from 'react-native';
import { showToast } from './showToast';

export const openExternalLink = async (
  link?: string,
  onSuccess?: () => void,
  customError?: string,
): Promise<void> => {
  onSuccess?.();

  try {
    if (!link) {
      showToast({
        title: 'No url provided',
        type: 'error',
        position: 'top',
      });

      return;
    }

    await Linking.openURL(link);
  } catch (error) {
    const message = customError ?? (error as Error).message;

    showToast({
      title: message,
      type: 'error',
      position: 'top',
    });
  }
};
