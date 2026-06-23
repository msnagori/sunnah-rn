import { normalizedSizes } from "@/theme";

import { usePathname } from "expo-router";
import { ReactElement, useCallback, useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDispatch } from "react-redux";

import { PrimaryButton } from "../PrimaryButton/PrimaryButton";
import { View } from "../View/View";
import { styles } from "./OnboardingFooter.styles";

export function OnboardingFooter(): ReactElement {
  const { t } = useTranslation("onboardingFooter");
  const Insets = useSafeAreaInsets();
  const dispatch = useDispatch();
  const pathname = usePathname();

  const handleContinuePress = useCallback((): void => {
    switch (pathname) {
      case "/what-your-goal":
        //router.push("/(onboarding)/select-gender");
        break;

      default:
        break;
    }
  }, [pathname]);

  const buttonTitle = useMemo((): string => {
    switch (pathname) {
      case "/onboarding-get-started":
        return t("GetStarted");

      case "/personalized-plan-result":
        return t("LetGetStarted");

      default:
        return t("Next");
    }
  }, [pathname]);

  const disablePrimaryButton = useMemo((): boolean => {
    switch (pathname) {
      case "/what-your-goal":
        return false;

      default:
        return false;
    }
  }, [pathname]);

  const hasConnectHealth: boolean = pathname === "/connect-health-kit";

  const hideBottom: boolean =
    pathname === "/login-dashboard" ||
    pathname === "/creating-personalized-plan.loading";

  return (
    <>
      {hideBottom ? null : (
        <View
          style={[
            styles.viewContainer,
            { paddingBottom: normalizedSizes.size16 + Insets.bottom },
          ]}
        >
          {hasConnectHealth ? (
            <View space="size8">
              <PrimaryButton title={"Next"} onPress={handleContinuePress} />
            </View>
          ) : (
            <PrimaryButton
              title={buttonTitle}
              onPress={handleContinuePress}
              disabled={disablePrimaryButton}
            />
          )}
        </View>
      )}
    </>
  );
}
