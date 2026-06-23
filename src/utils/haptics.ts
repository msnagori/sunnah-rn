import * as Haptics from "expo-haptics";
import { isiOS } from "./platform";
export async function selectHaptic(): Promise<void> {
  if (isiOS) {
    await Haptics.selectionAsync();
  }
}

export async function hapticImpactFeedbackIOS(
  impactLevel: Haptics.ImpactFeedbackStyle
) {
  await Haptics.impactAsync(impactLevel);
}

export async function hapticImpactAndroid(type: Haptics.AndroidHaptics) {
  await Haptics.performAndroidHapticsAsync(type);
}

export async function hapticLight(): Promise<void> {
  if (isiOS) {
    void hapticImpactFeedbackIOS(Haptics.ImpactFeedbackStyle.Light);
  } else {
    void hapticImpactAndroid(Haptics.AndroidHaptics.Context_Click);
  }
}

export async function hapticMedium(): Promise<void> {
  if (isiOS) {
    void hapticImpactFeedbackIOS(Haptics.ImpactFeedbackStyle.Medium);
  } else {
    void hapticImpactAndroid(Haptics.AndroidHaptics.Context_Click);
  }
}
export async function hapticHeavy(): Promise<void> {
  if (isiOS) {
    void hapticImpactFeedbackIOS(Haptics.ImpactFeedbackStyle.Heavy);
  } else {
    void hapticImpactAndroid(Haptics.AndroidHaptics.Context_Click);
  }
}

export async function hapticSoft(): Promise<void> {
  if (isiOS) {
    void hapticImpactFeedbackIOS(Haptics.ImpactFeedbackStyle.Soft);
  } else {
    void hapticImpactAndroid(Haptics.AndroidHaptics.Context_Click);
  }
}
