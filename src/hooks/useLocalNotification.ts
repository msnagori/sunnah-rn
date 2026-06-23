import * as Notifications from "expo-notifications";
import { useRef } from "react";
import { Platform } from "react-native";

/** Clears the numeric badge on the app icon (iOS; supported Android launchers). */
export async function clearAppIconBadge(): Promise<void> {
  try {
    await Notifications.setBadgeCountAsync(0);
  } catch (e) {
    console.warn("clearAppIconBadge failed:", e);
  }
}

// Global notification handler is configured in NotificationService.ts
 
// For Android 8.0+, we must create a notification channel
if (Platform.OS === "android") {
  Notifications.setNotificationChannelAsync("default", {
    name: "default",
    importance: Notifications.AndroidImportance.MAX,
    vibrationPattern: [0, 250, 250, 250],
    lightColor: "#FF231F7C",
  });
}
 
// Ensure notifications show up when the app is in the foreground
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export function useLocalNotification() {
  const notificationIdRef = useRef<string | null>(null);
  /**
   * Ensure we have notification permissions
   * Returns: true = granted, false = not granted
   */
  async function ensureNotificationPermission(): Promise<boolean> {
    const settings = await Notifications.getPermissionsAsync();

    // Already granted
    if (
      settings.granted ||
      settings.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL
    ) {
      return true;
    }

    // Request permission
    const request = await Notifications.requestPermissionsAsync({
      ios: {
        allowAlert: true,
        allowBadge: true,
        allowSound: true,
      },
    });

    return (
      request.granted ||
      request.ios?.status === Notifications.IosAuthorizationStatus.PROVISIONAL
    );
  }
  /**
   * Schedule a notification for a specific Date/Time
   */
  async function scheduleNotificationAt(dateTime: Date) {
    // Cancel previous notification (if exists)

    // Ensure permission
    const hasPermission = await ensureNotificationPermission();
    if (!hasPermission) {
      console.warn("Notification permission not granted");
      return null;
    }

    if (notificationIdRef.current) {
      await Notifications.cancelScheduledNotificationAsync(
        notificationIdRef.current,
      );
      notificationIdRef.current = null;
    }

    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: "Sunburn Alert",
        body: "You're close to your sunburn risk limit. Please seek shade.",
        sound: true,
        priority: Notifications.AndroidNotificationPriority.HIGH,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.DATE,
        date: dateTime,
        channelId: "default",
      },
    });

    notificationIdRef.current = id;
    return id;
  }

  /**
   * Cancel the currently scheduled notification (if any)
   */
  async function cancelScheduledNotification() {
    if (notificationIdRef.current) {
      await Notifications.cancelScheduledNotificationAsync(
        notificationIdRef.current,
      );
      notificationIdRef.current = null;
    }
  }

  /**
   * Display a notification immediately (for foreground push notifications)
   */
  async function displayNotificationNow(
    title: string,
    body: string,
  ): Promise<string | null> {
    console.log("[LocalNotification] Attempting to display:", { title, body });
    // Ensure permission
    const hasPermission = await ensureNotificationPermission();
    if (!hasPermission) {
      console.warn("[LocalNotification] Permission denied");
      return null;
    }
    
    try {
      const id = await Notifications.scheduleNotificationAsync({
        content: {
          title,
          body,
          sound: true,
          priority: Notifications.AndroidNotificationPriority.HIGH,
          ...(Platform.OS === "android" ? { channelId: "default" } : {}),
        },
        // null trigger means "show immediately" across platforms.
        trigger: null,
      });
      console.log("[LocalNotification] Scheduled ID:", id);
      return id;
    } catch (error) {
      console.error("[LocalNotification] Schedule error:", error);
      return null;
    }
  }

  return {
    scheduleNotificationAt,
    cancelScheduledNotification,
    displayNotificationNow,
    currentNotificationId: notificationIdRef.current,
    ensureNotificationPermission,
  };
}
