import { getApp } from "@react-native-firebase/app";
import {
  AuthorizationStatus,
  FirebaseMessagingTypes,
  getMessaging,
  getToken,
  hasPermission,
  isDeviceRegisteredForRemoteMessages,
  onMessage,
  registerDeviceForRemoteMessages,
  requestPermission,
} from "@react-native-firebase/messaging";

import { useCallback, useState } from "react";
import { useDispatch } from "react-redux";


import { Platform } from "react-native";
import Toast from "react-native-toast-message";
import { isAndroid, isiOS } from "../utils";
import { useLocalNotification } from "./useLocalNotification";
import { soundService } from "../services/SoundService";

const app = getApp();
const messaging = getMessaging(app);

// Background message handler (must be set at top level)

type CustomNotificationStatus =
  | "NOT_DETERMINED"
  | "DENIED"
  | "AUTHORIZED"
  | "PROVISIONAL"
  | "EPHEMERAL";

interface NotificationModel {
  _id: string;
  title: string;
  message: string;
  type: string;
  createdAt: string;
  sentAt: string;
  opened: boolean;
  isAppSideNotification: boolean;
  metadata?: {
    surveyLink?: string;
  };
}
  interface UsePushNotificationCallback {
  requestPushNotificationPermission: () => Promise<boolean>;
  getFcmToken: () => Promise<string>;
  hasNotificationPermission: () => Promise<boolean>;
  hasPermisison: boolean;
  getPermissionStatus: () => Promise<CustomNotificationStatus>;
  setupForegroundNotificationHandler: (
    onForegroundNotification?: (payload: {
      title: string;
      body: string;
      data?: Record<string, string>;
    }) => void,
    shouldSuppressNotification?: (payload: {
      title: string;
      body: string;
      data?: Record<string, string>;
    }) => boolean,
  ) => () => void;
}


export function usePushNotification(): UsePushNotificationCallback {
  const { displayNotificationNow, ensureNotificationPermission } =
    useLocalNotification();

  const [hasPermisison, setHasPermisison] = useState<boolean>(false);

  const dispatch = useDispatch();

  async function hasNotificationPermission(): Promise<boolean> {
    const status = await hasPermission(messaging);
    const enabled =
      status === AuthorizationStatus.AUTHORIZED ||
      status === AuthorizationStatus.PROVISIONAL;
    return enabled;
  }

  // useEffect(() => {
  //   hasNotificationPermission().then((permission) => {
  //     setHasPermisison(permission);
  //   });
  // }, []);

  async function requestPushNotificationPermission(): Promise<boolean> {
    const authStatus = await requestPermission(messaging);

    const enabled =
      authStatus === AuthorizationStatus.AUTHORIZED ||
      authStatus === AuthorizationStatus.PROVISIONAL;

    if (isAndroid) {
      return await ensureNotificationPermission();
    }

    return enabled;
  }

  async function getPermissionStatus(): Promise<CustomNotificationStatus> {
    const authStatus = await requestPermission(messaging);

    const localizatedStatus: Record<
      FirebaseMessagingTypes.AuthorizationStatus,
      CustomNotificationStatus
    > = {
      "-1": "NOT_DETERMINED",
      "0": "DENIED",
      "1": "AUTHORIZED",
      "2": "PROVISIONAL",
      "3": "EPHEMERAL",
    };

    return localizatedStatus[authStatus];
  }

  async function getFcmToken(): Promise<string> {
    try {
      const isDeviceRegistered = isDeviceRegisteredForRemoteMessages(messaging);

      if (!isAndroid && !isDeviceRegistered) {
        await registerDeviceForRemoteMessages(messaging);
      }

      const token = await getToken(messaging);

      console.log("Here is FCM Token", token);
      return token;
    } catch (error) {
      console.log("Error FCM Token", error);
      return "";
    }
  }

  // useEffect(() => {
  //   const unsubscribe = setupForegroundNotificationHandler();

  //   // Cleanup on unmount
  //   return () => {
  //     unsubscribe();
  //   };
  // }, []);

  /**
   * Setup foreground notification handler
   * This must be called when the app starts to handle notifications while app is in foreground
   */
  const setupForegroundNotificationHandler = useCallback(
    (
      onForegroundNotification?: (payload: {
        title: string;
        body: string;
        data?: Record<string, string>;
      }) => void,
      shouldSuppressNotification?: (payload: {
        title: string;
        body: string;
        data?: Record<string, string>;
      }) => boolean,
    ): (() => void) => {
      if (!messaging) {
        return () => {};
      }

      const unsubscribe = onMessage(messaging, async (remoteMessage) => {
        console.log(
          "[PushNotification] Received foreground message:",
          JSON.stringify(remoteMessage),
        );
        // Display the notification using local notification
        const { notification, data } = remoteMessage;

        if (notification?.title && notification?.body) {
          const payload = {
            title: notification.title,
            body: notification.body,
            data: data as Record<string, string> | undefined,
          };

          if (shouldSuppressNotification?.(payload)) {
            return;
          }

          const notificationItem: NotificationModel = {
            _id: new Date().toISOString(),
            title: notification?.title,
            message: notification?.body,
            type: "INFO",
            createdAt: new Date().toISOString(),
            sentAt: "",
            opened: false,
            isAppSideNotification: true,
          };

          if (data !== undefined) {
            notificationItem["_id"] = data["notificationId"] as string;
            notificationItem["metadata"] = {
              surveyLink: data["surveyLink"] as string,
            };
            notificationItem["type"] = data["type"] as string;
          }

          onForegroundNotification?.(payload);

          console.log("[PushNotification] Processing foreground message for platform:", Platform.OS);

          // On iOS we render an in-app banner fallback to match the system style.
          if (isiOS) {
            console.log("[PushNotification] Showing iOS custom toast");
            soundService.playNotificationSound();
            Toast.show({
              type: "foregroundNotification",
              text1: notification.title,
              text2: notification.body,
            });
          } else {
            console.log("[PushNotification] Attempting to display local notification on Android...");
            try {
              const result = await displayNotificationNow(notification.title, notification.body);
              console.log("[PushNotification] displayNotificationNow result:", result);
            } catch (error) {
              console.error("[PushNotification] Error displaying local notification:", error);
            }
          }
        } else {
          console.log(
            "[PushNotification] Message received but no notification title/body found.",
          );
        }
      });

      return unsubscribe;
    },
    [displayNotificationNow],
  );

  return {
    requestPushNotificationPermission,
    getFcmToken,
    hasNotificationPermission,
    hasPermisison,
    getPermissionStatus,
    setupForegroundNotificationHandler
  };
}
