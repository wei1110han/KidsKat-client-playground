import { StyleSheet } from 'react-native';

import { TAB_DIMENSIONS } from './constants';

export const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabsContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FAFAFA',
    borderRadius: 50,
    width: 344,
    height: 48,
    padding: TAB_DIMENSIONS.containerPadding,
  },
  tab: {
    width: TAB_DIMENSIONS.width,
    height: TAB_DIMENSIONS.height,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 500,
    backgroundColor: 'transparent',
    zIndex: 1,
  },
  tabActiveBackground: {
    position: 'absolute',
    left: TAB_DIMENSIONS.containerPadding,
    width: TAB_DIMENSIONS.width,
    height: TAB_DIMENSIONS.height,
    backgroundColor: '#FEFEFE',
    borderRadius: 500,
    shadowColor: 'rgba(83, 83, 83, 0.1)',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 1,
    shadowRadius: 4,
    elevation: 3,
    zIndex: 0,
  },
});
