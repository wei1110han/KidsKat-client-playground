import { FC, useCallback } from 'react';
import { Animated, View, ViewStyle } from 'react-native';

import { TouchableButton } from '@/components/buttons';
import palette from '@/themes/palettes/light.palette';
import { Typography } from '../Typography';
import { ICON_SIZE } from './constants';
import { useAnimation } from './useAnimation';
import { RNTabBarProps } from '@/types';
import { getStyles } from './styles';

interface Props extends RNTabBarProps {
  style?: ViewStyle;
  hideTitle?: boolean;
}

export const TabBar: FC<Props> = ({
  navigationState,
  jumpTo,
  position,
  style,
  activeColor = palette.text.blue,
  inactiveColor = palette.text.default,
  options,
  hideTitle = false,
}) => {
  const styles = getStyles();
  const { animatedIndicatorStyle, handleTabsContainerLayout, isAnimating } =
    useAnimation({ navigationState, position });

  const handleTabPress = useCallback(
    (routeKey: string) => {
      if (isAnimating) {
        return;
      }

      jumpTo(routeKey);
    },
    [isAnimating, jumpTo],
  );

  return (
    <View style={[styles.wrapper, style]}>
      <View style={styles.tabsContainer} onLayout={handleTabsContainerLayout}>
        <Animated.View style={[styles.indicator, animatedIndicatorStyle]} />

        {navigationState.routes.map((route, index) => {
          const focused = index === navigationState.index;
          const color = focused ? activeColor : inactiveColor;
          const renderIcon = options?.[route.key].icon;

          return (
            <TouchableButton
              key={route.key}
              onPress={() => handleTabPress(route.key)}
              style={styles.tab}>
              {renderIcon &&
                renderIcon({ route, focused, color, size: ICON_SIZE })}
              {!hideTitle && (
                <Typography type="smallTitle" style={{ color }}>
                  {route.title}
                </Typography>
              )}
            </TouchableButton>
          );
        })}
      </View>
    </View>
  );
};
