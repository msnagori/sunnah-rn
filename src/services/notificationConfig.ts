import * as Notifications from "expo-notifications";
import { Platform } from "react-native";

let androidChannelPromise: Promise<void> | null = null;
export const DEFAULT_ANDROID_NOTIFICATION_CHANNEL_ID = "high-priority-v2";

export function configureForegroundNotifications(): void {
  Notifications.setNotificationHandler({
    handleNotification: async notification => {
      const data = notification.request.content.data as
        | Record<string, unknown>
        | undefined;
      const soundOnly = data?.__foregroundSoundOnly === "1";

      if (soundOnly) {
        return {
          shouldPlaySound: true,
          shouldSetBadge: false,
          shouldShowBanner: false,
          shouldShowList: false,
        };
      }

      return {
        shouldPlaySound: true,
        shouldSetBadge: true,
        shouldShowBanner: false,
        shouldShowList: false,
      };
    },
  });
}

export async function ensureDefaultAndroidNotificationChannel(): Promise<void> {
  if (Platform.OS !== "android") {
    return;
  }

  if (!androidChannelPromise) {
    androidChannelPromise = Notifications.setNotificationChannelAsync(
      DEFAULT_ANDROID_NOTIFICATION_CHANNEL_ID,
      {
        name: "default",
        importance: Notifications.AndroidImportance.MAX,
        vibrationPattern: [0, 250, 250, 250],
        lightColor: "#FF231F7C",
        sound: "default",
        lockscreenVisibility:
          Notifications.AndroidNotificationVisibility.PUBLIC,
        bypassDnd: false,
        showBadge: true,
      },
    ).then(() => undefined);
  }

  await androidChannelPromise;
}

// Configure as soon as this module loads.
configureForegroundNotifications();
