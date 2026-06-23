import React, { ReactElement } from "react";

import { IcnArrowLeftWhite } from "@/assets/icons";
import { router } from "expo-router";
import { TouchableOpacity } from "react-native";
import { Spacer } from "../Spacer/Spacer";
import { Text } from "../Text/Text";
import { View } from "../View/View";
import { styles } from "./NavBar.styles";
interface NavProps {
  title: string;
  leftButtonIcon?: ReactElement | undefined;
  onLeftPress?: () => void;
}

export const NavBar = ({
  title,
  leftButtonIcon = <IcnArrowLeftWhite />,
  onLeftPress,
}: NavProps) => {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.left}
        hitSlop={20}
        onPress={() => {
          router.back();
        }}
      >
        {leftButtonIcon ? leftButtonIcon : null}
      </TouchableOpacity>
      <Text fontWeight="bold" style={styles.title}>
        {title}
      </Text>
      <Spacer width="size28" />
    </View>
  );
};
