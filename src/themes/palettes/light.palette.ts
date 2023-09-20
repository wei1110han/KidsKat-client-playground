const palette = {
  background: {
    default: '#FAFAFA',
    disabled: '#979797',
    dark: '#F5F5F5',
    blue: '#096FFD',
    yellow: '#FEA900',
    orange: '#FF7B33',
    pink: '#D70FDB',
  },
  text: {
    default: '#2C2C2C',
    secondary: '#565656',
    tertiary: '#808080',
    disabled: '#D5D5D5',
    hints: '#AAAAAA',
  },
  border: {
    default: '#3C3C435C',
  },
  icon: {
    default: '#2C2C2C',
    stroke: '#EAEAEA',
  },
};

export type Palette = typeof palette;

export default palette;
