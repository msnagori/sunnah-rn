import { Text } from "@/components";
import React from "react";
import { TouchableOpacity } from "react-native";
import { styles } from "./HelpButton.styles";

interface SubProps {
  onPress: () => void;
}
const HelpButton = ({ onPress }: SubProps) => {
  return (
    <TouchableOpacity style={styles.container} onPress={onPress} hitSlop={20}>
      <Text style={styles.title} fontWeight="semibold">
        {"Help"}
      </Text>
    </TouchableOpacity>
  );
};

export default HelpButton;
