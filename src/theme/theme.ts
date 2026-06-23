export const colors = {
  //primary: '#2E7D32', // The rich dark green
  primary: '#006838', // The rich dark green
  primaryLight: '#368953',
  //secondary: '#C9A227', // The gold/brown accent
  secondary: '#D9AD56', // The gold/brown accent
  background: '#FCFDFD', // Off-white clean background
  surface: '#FFFFFF', // White cards
  text: {
    primary: '#1E2939',
    //secondary: '#565A57',
    secondary: '#99A1AF',
    secondary2: '#6A7282',
    secondary3:"#364153",
    light: '#FFFFFF',
    white60:"#FFFFFF99"
  },
  border: '#E0E8E2', // Light green-gray border for cards
  error: '#E53E3E',
  success: '#38A169',
  tileBg:"#F3F4F6"
};

export const typography = {
  h1: { fontSize: 32, fontWeight: 'bold' as const },
  h2: { fontSize: 24, fontWeight: 'bold' as const },
  h3: { fontSize: 18, fontWeight: '600' as const },
  body: { fontSize: 16, fontWeight: '400' as const },
  caption: { fontSize: 14, fontWeight: '400' as const },
  small: { fontSize: 12, fontWeight: '400' as const },
};

export const spacing = {
  xs: 4,
  s: 8,
  m: 16,
  l: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  s: 4,
  m: 8,
  l: 12,
  xl: 16,
  xxl: 24,
  xxxl:42,
  round: 9999,
};

export const theme = {
  colors,
  typography,
  spacing,
  borderRadius,
};

export default theme;