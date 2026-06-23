import type { ReactElement } from "react";
import Svg, { Path, type SvgProps } from "react-native-svg";

export const IcnDownloadMedia = (props: SvgProps): ReactElement => {
  return (
    <Svg
    width={28}
    height={28}
    viewBox="0 0 28 28"
    fill="none"
    {...props}
  >
    <Path
      d="M0 13.986C0 6.262 6.262 0 13.986 0c7.725 0 13.987 6.262 13.987 13.986 0 7.725-6.262 13.987-13.987 13.987C6.262 27.973 0 21.71 0 13.986Z"
      fill="#F3F4F6"
    />
    <Path
      d="M19.985 15.986v2.666a1.333 1.333 0 0 1-1.333 1.333H9.321a1.333 1.333 0 0 1-1.333-1.332v-2.667"
      stroke="#4A5565"
      strokeWidth={1.333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="m10.654 12.653 3.332 3.333 3.333-3.333M13.986 15.987V7.988"
      stroke="#4A5565"
      strokeWidth={1.333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
  );
};
