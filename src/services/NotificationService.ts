import * as Notifications from "expo-notifications";
import { Platform } from "react-native";
import {
  DEFAULT_ANDROID_NOTIFICATION_CHANNEL_ID,
  ensureDefaultAndroidNotificationChannel,
} from "./notificationConfig";

const DAY_TO_WEEKDAY: Record<string, number> = {
  Sunday: 1,
  Monday: 2,
  Tuesday: 3,
  Wednesday: 4,
  Thursday: 5,
  Friday: 6,
  Saturday: 7,
};

export const NotificationService = {
  async requestPermissions() {
    const settings = await Notifications.getPermissionsAsync();
    if (settings.granted) {
      return true;
    }

    const request = await Notifications.requestPermissionsAsync({
      ios: {
        allowAlert: true,
        allowBadge: true,
        allowSound: true,
        allowProvisional: false,
      },
    });

    return request.granted;
  },

  /**
   * Schedules a weekly repeating notification for a specific day and time.
   * @param id The base reminder ID
   * @param day 'Sunday', 'Monday', etc.
   * @param time 'HH:mm' 24hr format
   * @param title Notification title
   * @param body Notification body
   * @param sunnahId Associated Sunnah ID for deep linking
   * @param categoryId Associated Category ID for deep linking
   * @returns Generated notification identifier
   */
  async scheduleWeeklyForDay(
    id: string,
    day: string,
    time: string,
    title: string,
    body: string,
    sunnahId?: string,
    categoryId?: string,
  ): Promise<string | null> {
    const hasPermission = await this.requestPermissions();
    if (!hasPermission) return null;
    await ensureDefaultAndroidNotificationChannel();

    const weekday = DAY_TO_WEEKDAY[day];
    if (!weekday) return null;

    const [hourStr, minuteStr] = time.split(":");
    const hour = parseInt(hourStr, 10);
    const minute = parseInt(minuteStr, 10);

    const notificationId = await Notifications.scheduleNotificationAsync({
      content: {
        title,
        body,
        sound: "default",
        interruptionLevel: "active",
        priority: Notifications.AndroidNotificationPriority.HIGH,
        ...(Platform.OS === "android"
          ? { channelId: DEFAULT_ANDROID_NOTIFICATION_CHANNEL_ID }
          : {}),
        data: { reminderId: id, day, sunnahId, categoryId },
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.WEEKLY,
        weekday,
        hour,
        minute,
        ...(Platform.OS === "android"
          ? { channelId: DEFAULT_ANDROID_NOTIFICATION_CHANNEL_ID }
          : {}),
      },
    });

    return notificationId;
  },

  /**
   * Schedules notifications for all selected days.
   * Returns a map of Day -> NotificationIdentifier.
   */
  async scheduleReminder(
    id: string,
    days: string[],
    time: string,
    title: string,
    body: string,
    sunnahId?: string,
    categoryId?: string,
  ): Promise<Record<string, string>> {
    const identifiers: Record<string, string> = {};
    for (const day of days) {
      const notifId = await this.scheduleWeeklyForDay(
        id,
        day,
        time,
        title,
        body,
        sunnahId,
        categoryId,
      );
      if (notifId) {
        identifiers[day] = notifId;
      }
    }
    return identifiers;
  },

  async cancelNotifications(identifiers: string[]) {
    for (const identifier of identifiers) {
      if (identifier) {
        await Notifications.cancelScheduledNotificationAsync(identifier);
      }
    }
  },

  async cancelAll() {
    await Notifications.cancelAllScheduledNotificationsAsync();
  },
};
