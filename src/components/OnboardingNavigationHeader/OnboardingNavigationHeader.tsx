import { IconBack } from "@/assets/icons";
import { router, usePathname } from "expo-router";
import { ReactElement, useCallback } from "react";
import { useTranslation } from "react-i18next";
import { TouchableOpacity } from "react-native";
import { Text } from "../Text/Text";
import { View } from "../View/View";
import { styles } from "./OnboardingNavigationHeader.styles";

interface OnboardingNavigationHeaderProps {
  title?: string;
}

export function OnboardingNavigationHeader({
  title,
}: OnboardingNavigationHeaderProps): ReactElement {
  const { t } = useTranslation("onboardingNavigationHeader");
  const pathname = usePathname();
  const editable = pathname === "/edit-profile-information";

  const pageTitle: Record<string, string> = {
    "/what-your-goal": "Goal",
    "/select-gender": "Body",
    "/what-date-of-birth": "Body",
    "/what-measurement-system-use": "Body",
    "/what-height": "Body",
    "/what-weight": "Body",
    "/what-activity-level": "ActivityLevel",
    "/what-weight-goal": "WeightGoal",
    "/how-fast-want-achieve-goal": "WeightGoal",
    "/how-many-meals-preferred-day": "MealHabits",
    "/follow-specific-diet": "MealHabits",
    "/food-allergies": "MealHabits",
    "/water-usually-drink-per-day": "Lifestyle",
    "/hours-usually-sleep-night": "Lifestyle",
    "/daily-activity-steps-goal": "Lifestyle",
    "/health-concerns": "Lifestyle",
    "/connect-health-kit": "Apple Health",
  };

  const skipPages: string[] = [
    "/water-usually-drink-per-day",
    "/hours-usually-sleep-night",
    "/daily-activity-steps-goal",
    "/health-concerns",
  ];

  const canSkip: boolean = skipPages.includes(pathname);

  const restrictedPagesToBack: string[] = [
    "/personalized-plan-result",
    "/creating-personalized-plan.loading",
  ];
  const canBack: boolean = !restrictedPagesToBack.includes(pathname);

  // Activity level
  const handleBackPress = (): void => {
    router.dismiss();
  };

  const handleSkipPress = useCallback((): void => {
    if (pathname === "/water-usually-drink-per-day") {
      router.push("/hours-usually-sleep-night");
    }
    if (pathname === "/hours-usually-sleep-night") {
      router.push("/daily-activity-steps-goal");
    }
    if (pathname === "/daily-activity-steps-goal") {
      router.push("/health-concerns");
    }
    if (pathname === "/health-concerns") {
    }
  }, [pathname, canSkip]);

  return (
    <View style={styles.viewContainer}>
      <TouchableOpacity
        onPress={handleBackPress}
        disabled={!canBack}
        style={styles.buttonBack}
      >
        {canBack && <IconBack />}
      </TouchableOpacity>
      <Text fontSize="size16" fontWeight="medium" center>
        {t(title ?? pageTitle[pathname])}
      </Text>
      <TouchableOpacity
        onPress={handleSkipPress}
        disabled={!canSkip}
        style={styles.buttonBack}
      >
        {canSkip && <Text fontSize="size14">{t("Skip")}</Text>}
      </TouchableOpacity>
    </View>
  );
}
