const palette = {
  colors: {
    black: '#2C2C2C',
    blue: '#096FFD',
    yellow: '#FEA900',
    orange: '#FF7B33',
    darkOrange: '#FF5A00',
    pink: '#D70FDB',
    white: '#FFFFFF',
  },
  system: {
    error: '#FF003D',
    shadow: 'rgba(0,0,0,0.2)',
  },
  background: {
    default: '#fff',
    disabled: '#979797',
    dark: '#F5F5F5',
    gray: '#F8F8F8',
    light: '#FAFAFA',
    lightBlue: '#E2E9FF',
    overlay: '#2C2C2C33',
    backdrop: '#2C2C2C4D',
    lightYellow: '#FFDD99',
  },
  text: {
    default: '#2C2C2C',
    secondary: '#565656',
    tertiary: '#808080',
    blue: '#096FFD',
    white: '#FAFAFA',
    disabled: '#D5D5D5',
    darkDisabled: '#979797',
    hints: '#AAAAAA',
    error: '#FF003D',
    pink: '#D70FDB',
    // Tab colors
    available: '#FF5A00',
    heading: '#FEA900',
    camp: '#D70FDB',
    invites: '#096FFD',
  },
  border: {
    default: '#3C3C435C',
    dark: '#727272',
    light: '#ECECEC',
  },
  icon: {
    stroke: '#EAEAEA',
    strokeLight: '#ECECEC',
  },
};

export type Palette = typeof palette;

export default palette;
