import { FC, useCallback } from 'react';
import { Animated, View, ViewStyle } from 'react-native';

import { TouchableButton } from '@/components';
import palette from '@/themes/palettes/light.palette';
import { Typography } from '../Typography';
import { ICON_SIZE } from './constants';
import { useAnimation } from './useAnimation';
import { NotificationScreenTabs, RNTabBarProps } from '@/types';
import { getStyles } from './styles';
import { BadgeButton } from '@/navigation/navigators/client/components';
import { NotificationCountType } from '@/types';

interface Props extends RNTabBarProps {
  style?: ViewStyle;
  hideTitle?: boolean;
}

export const TabBar: FC<Props> = ({
  navigationState,
  jumpTo,
  style,
  activeColor = palette.text.blue,
  inactiveColor = palette.text.default,
  options,
  hideTitle = false,
}) => {
  const styles = getStyles();
  const { animatedIndicatorStyle, handleTabsContainerLayout, isAnimating } =
    useAnimation({ navigationState });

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
              {renderIcon && (
                <View pointerEvents="none">
                  {renderIcon({ route, focused, color, size: ICON_SIZE })}

                  {route.key === NotificationScreenTabs.MESSAGES && (
                    <BadgeButton
                      type={NotificationCountType.GENERAL}
                      style={styles.badge}
                    />
                  )}

                  {route.key === NotificationScreenTabs.FRIENDS && (
                    <BadgeButton
                      type={NotificationCountType.FRIENDS}
                      style={styles.badge}
                    />
                  )}
                </View>
              )}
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
