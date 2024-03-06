import { ActivityIndicator, StyleSheet, View } from 'react-native';
import { styles } from './styles';

import palette from '@/themes/palettes/light.palette';
import { useDebounce } from '@/hooks';
import { memo } from 'react';

interface Props {
  visible?: boolean;
}

export const Loader = memo(({ visible = false }: Props) => {
  const _visible = useDebounce(visible);

  if (!_visible && !visible) {
    return;
  }

  return (
    <View style={[styles.content, StyleSheet.absoluteFill]}>
      <ActivityIndicator
        color={palette.text.tertiary}
        size={'large'}
        animating={_visible || visible}
      />
    </View>
  );
});
