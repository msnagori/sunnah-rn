import React from "react";

import { IcnMoneyOne, IcnSettings } from "@/assets/icons";
import { router } from "expo-router";
import { TouchableOpacity } from "react-native";
import ProButton from "../ProButton/ProButton";
import { Spacer } from "../Spacer/Spacer";
import { Text } from "../Text/Text";
import { View } from "../View/View";
import { styles } from "./NavBarBigTitle.styles";
interface NavProps {
  title: string;
  rightButtonType: "pro" | "credit" | "none";
  showSettingButton?: boolean;
  onRightPress: () => void;
  onSettingPress?: () => void;
}
const NavBarBigTitle = ({
  title,
  rightButtonType = "pro",
  showSettingButton = false,
  onRightPress,
  onSettingPress,
}: NavProps) => {
  return (
    <View style={styles.container}>
      <Text fontWeight="bold" style={styles.title}>
        {title}
      </Text>
      {rightButtonType !== "none" ? (
        <ProButton
          title={rightButtonType === "pro" ? "PRO" : "200"}
          onPress={() => {
            if (rightButtonType === "pro") {
              router.push({
                pathname: "/paywall",
                params: { isFromSettings: "1" },
              });
            } else {
              router.push("/credit-paywall");
            }
            onRightPress();
          }}
          icon={rightButtonType === "credit" ? <IcnMoneyOne /> : undefined}
        />
      ) : null}
      <Spacer width="size16" />
      {showSettingButton ? (
        <TouchableOpacity hitSlop={20} onPress={onSettingPress}>
          <IcnSettings />
        </TouchableOpacity>
      ) : null}
    </View>
  );
};

export default NavBarBigTitle;
