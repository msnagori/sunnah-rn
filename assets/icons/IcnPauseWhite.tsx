import type { ReactElement } from "react";
import Svg, { ClipPath, Defs, G, Path, type SvgProps } from "react-native-svg";

export const IcnPauseWhite = (props: SvgProps): ReactElement => {
  return (
    <Svg
      width={32}
      height={32}
      fill="none"
      viewBox="0 0 32 32"
      {...props}
    >
      <G clipPath="url(#a)">
        <Path
          d="M6.1 0h6.05c.292 0 .572.15.778.417.206.266.322.628.322 1.005v29.156c0 .377-.116.739-.322 1.005-.207.267-.486.417-.778.417H6.1c-.292 0-.572-.15-.778-.417A1.657 1.657 0 0 1 5 30.578V1.422c0-.377.116-.739.322-1.005C5.528.15 5.808 0 6.1 0Zm13.75 0h6.05c.292 0 .572.15.778.417.206.266.322.628.322 1.005v29.156c0 .377-.116.739-.322 1.005-.207.267-.486.417-.778.417h-6.05c-.292 0-.572-.15-.778-.417a1.657 1.657 0 0 1-.322-1.005V1.422c0-.377.116-.739.322-1.005C19.28.15 19.558 0 19.85 0Z"
          fill="#fff"
        />
      </G>
      <Defs>
        <ClipPath id="a">
          <Path fill="#fff" d="M0 0h31.99v31.99H0z" />
        </ClipPath>
      </Defs>
    </Svg>
  );
};
