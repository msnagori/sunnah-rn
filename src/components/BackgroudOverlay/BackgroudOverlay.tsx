import { ReactElement } from "react";
import { View } from "../View/View";

export function BackgroudOverlay(): ReactElement {
  return (
    <View isAbsolute color="white">
      {/* <Image
        cachePolicy={"disk"}
        source={image.BackgroundOverlay}
        style={{ flex: 1 }}
      /> */}
    </View>
  );
}
