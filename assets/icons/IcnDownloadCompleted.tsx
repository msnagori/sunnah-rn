import theme from "@/theme/theme";
import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnDownloadCompleted = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={28}
    height={28}
    viewBox="0 0 28 28"
    fill="none"
    {...props}
  >
    <Path
      d="M0 13.41C0 6.002 6.003 0 13.41 0h1.153c7.406 0 13.41 6.003 13.41 13.41 0 7.405-6.004 13.408-13.41 13.408H13.41C6.003 26.818 0 20.815 0 13.41Z"
      fill={props.fill ?? theme.colors.primary}
    />
    <Path
      d="M19.985 15.986v2.666a1.333 1.333 0 0 1-1.333 1.333H9.321a1.333 1.333 0 0 1-1.333-1.332v-2.667"
      stroke={props.stroke ?? "#fff"}
      strokeWidth={1.333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="m10.654 12.653 3.332 3.333 3.333-3.333M13.986 15.987V7.988"
      stroke={props.stroke ?? "#fff"}
      strokeWidth={1.333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
