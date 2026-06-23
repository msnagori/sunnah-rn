import React, { ReactElement } from "react";
import { TouchableOpacity } from "react-native";
import { Text } from "../Text/Text";
import { styles } from "./ProButton.styles";

const ProButton = ({
  title,
  icon,
  onPress,
}: {
  title: string;
  icon?: ReactElement | undefined;
  onPress: () => void;
}) => {
  return (
    <TouchableOpacity onPress={onPress} style={styles.container}>
      {icon && icon}
      <Text style={styles.title} fontWeight="semibold">
        {title}
      </Text>
    </TouchableOpacity>
  );
};

export default ProButton;
