import { Sizes } from "@/theme";
import { View } from "../View/View";

interface SpacerProps {
  height?: Sizes;
  width?: Sizes;
}

export function Spacer({ height = "size12", width = "size12" }: SpacerProps) {
  return <View height={height} width={width} />;
}
