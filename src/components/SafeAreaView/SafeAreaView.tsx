import { Color, Sizes } from "@/theme";
import { ReactElement } from "react";
import { StyleProp, ViewStyle } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { View } from "../View/View";

type Edges = "top" | "bottom";

interface SafeAreaViewProps {
  color?: Color;
  children: React.ReactNode;
  ignoreEdges?: Edges[];
  enabledOverlay?: boolean;
  space?: Sizes;
  px?: Sizes;
}

export function SafeAreaView({
  color = "clear",
  children,
  ignoreEdges = [],
  enabledOverlay = true,
  space,
  px,
}: SafeAreaViewProps): ReactElement {
  const insets = useSafeAreaInsets();
  const styleSafeEdges: StyleProp<ViewStyle> = [
    !ignoreEdges.includes("top") && { marginTop: insets.top },
    !ignoreEdges.includes("bottom") && { marginBottom: insets.bottom },
  ];
  return (
    <View isFlex={true} color={color} space={space} px={px}>
      <View color={"clear"} isFlex={true} style={styleSafeEdges}>
        {children}
      </View>
    </View>
  );
}
