import React, {ReactNode} from 'react';

import {SafeAreaView, StatusBar, View} from 'react-native';

//app themes
import {themes, ThemeContext, ThemesName} from '@/themes';
import {useTheme} from '@/hooks';

type PropTypes = {
  children: ReactNode;
};

export const ThemeLayout: React.FC<PropTypes> = (props: PropTypes) => {
  return (
    <ThemeContext.Provider value={themes[ThemesName.LIGHT]}>
      <ThemeLayoutContent {...props}>{props.children}</ThemeLayoutContent>
    </ThemeContext.Provider>
  );
};

const ThemeLayoutContent: React.FC<PropTypes> = ({children}) => {
  const {pallete} = useTheme();

  return (
    <View style={{height: '100%', backgroundColor: pallete.background.default}}>
      <View
        style={{
          flex: 1,
        }}>
        {children}
      </View>
    </View>
  );
};
