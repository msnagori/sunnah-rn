export const colorPrimitives: Record<string, string> = {
  black: "#000000",
  white: "#ffffff",
  white60: "#FFFFFF99",
  white70: "#FFFFFFB3",
  white32: "#FFFFFF52",
  colorF8F9FA: "#F8F9FA",
  color00000099: "#00000099",
  frostedGray: "#D8DADF",
  clear: "transparent",
  color0000000D: "#0000000D",
  colorFFFFFF1A: "#FFFFFF1A",
  //----
  themeBg: "#0A0A0A",
  themeGradientStart: "#845BFF",
  themeGradientEnd: "#D232FF",
  pink16: "#D232FF29",
  gray8E8E8E: "#8E8E8E",
  secondaryText: "#808080",
  gray161616: "#161616",
  gray999999: "#999999",
  bg1C1C1E80: "#1C1C1E80",
  yellowBG: "#FEE83E",
  gray7F7F7F: "#7F7F7F",
  gray9A9A9A: "#9A9A9A",
  //***** */
  gold_D9AE2A_txt:"#D9AE2A",
  border_CED6E4:"#CED6E4",
  primaryGreen:"#006838",
  primaryOrange:"#D9AD56"
};

export type RGBAColor = `rgba(${number},${number},${number},${number})`;
export type Color = keyof typeof colorPrimitives;
export type ColorOrRGBA = Color;
