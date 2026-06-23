import { persistor, store } from "@/store";
import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider,
} from "@react-navigation/native";
import { BlurView } from "expo-blur";
import * as Haptics from "expo-haptics";
import * as Notifications from "expo-notifications";
import { Stack, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Image, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import "react-native-reanimated";
import Toast, {
  ToastConfig,
  ToastConfigParams,
} from "react-native-toast-message";
import { Provider } from "react-redux";
import { PersistGate } from "redux-persist/integration/react";

import { useColorScheme } from "@/hooks/use-color-scheme";

import { DevelopmentAlert } from "@/components/DevelopmentAlert";
import { MiniPlayer } from "@/components/MiniPlayer";
import { usePushNotification } from "@/hooks/usePushNotification";
import { DatabaseService } from "@/services/DatabaseService";
import "@/services/notificationConfig";
import { soundService } from "@/services/SoundService";
import { syncService } from "@/services/sync/SyncService";
import { RootState } from "@/store";
import { syncFavourites } from "@/store/slices/favouriteSlice";
import { hideDevelopmentAlert } from "@/store/slices/uiSlice";
import { getApp } from "@react-native-firebase/app";
import { getMessaging } from "@react-native-firebase/messaging";
import { useFonts } from "expo-font";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

export const unstable_settings = {
  anchor: "index",
};

const APP_NOTIFICATION_ICON = require("../assets/images/app-icon.png");

const toastConfig: ToastConfig = {
  foregroundNotification: ({ text1, text2, props }: ToastConfigParams<any>) => (
    <TouchableOpacity
      activeOpacity={0.8}
      style={styles.bannerContainer}
      onPress={() => {
        Toast.hide();
        props?.onPress?.();
      }}
    >
      <BlurView intensity={80} tint="dark" style={StyleSheet.absoluteFill} />
      <View style={styles.bannerInner}>
        <Image source={APP_NOTIFICATION_ICON} style={styles.bannerIcon} />
        <View style={styles.bannerContent}>
          <View style={styles.bannerHeader}>
            <Text numberOfLines={1} style={styles.bannerTitle}>
              {text1 ?? "Sunnah"}
            </Text>
            <Text style={styles.bannerTime}>now</Text>
          </View>
          <Text numberOfLines={2} style={styles.bannerBody}>
            {text2 ?? ""}
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  ),
};
const app = getApp();
const messaging = getMessaging(app);
function RootLayoutContent() {
  const colorScheme = useColorScheme();
  const dispatch = useDispatch();
  const router = useRouter();

  const { developmentAlertVisible } = useSelector(
    (state: RootState) => state.ui,
  );
  // const { displayNotificationNow } = useLocalNotification();
  const { setupForegroundNotificationHandler } = usePushNotification();

  const navigateToSunnah = async (categoryId: string, sunnahId?: string, categoryTitle?: string) => {
    let finalCategoryTitle = categoryTitle;

    if (!finalCategoryTitle || finalCategoryTitle === "Sunnah") {
      const dbTitle = await DatabaseService.getCategoryTitle(categoryId);
      if (dbTitle) {
        finalCategoryTitle = dbTitle;
      }
    }

    router.replace("/(tabs)/my-sunnah");
    if (router.canGoBack()) {
      router.back();
    }
    setTimeout(() => {
      //router.push(`/my-sunnah/${categoryId}` as any);
      router.push({
        pathname: '/my-sunnah/[categoryId]' as any,
        params: { categoryId: categoryId, categoryTitle: finalCategoryTitle ?? 'Sunnah Reminder' },
      })
    }, 500);
  };

  useEffect(() => {
    const unsubscribe = setupForegroundNotificationHandler();
    return unsubscribe;
  }, [setupForegroundNotificationHandler]);

  /* function setupForegroundNotificationHandler(): () => void {
    const unsubscribe = onMessage(messaging, async (remoteMessage) => {
      // Display the notification using local notification
      const { notification, data } = remoteMessage;

      if (notification?.title && notification?.body) {
        await displayNotificationNow(notification.title, notification.body);
      }
    });

    return unsubscribe;
  } */

  useEffect(() => {
    const subscription = Notifications.addNotificationReceivedListener(
      (notification) => {
        const data = notification.request.content.data as
          | Record<string, unknown>
          | undefined;
        const isSoundOnlyNotification = data?.__foregroundSoundOnly === "1";
        if (isSoundOnlyNotification) {
          return;
        }
        console.log('notification data 2 = ', data);
        const title = notification.request.content.title ?? "Sunnah";
        const body = notification.request.content.body ?? "";

        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
        soundService.playNotificationSound();

        Toast.show({
          type: "foregroundNotification",
          text1: title,
          text2: body,
          position: "top",
          autoHide: true,
          visibilityTime: 3800,
          topOffset: 54,
          props: {
            onPress: () => {
              if (data?.categoryId || data?.sunnahId) {
                const categoryId = (data.categoryId || data.sunnahId) as string;
                navigateToSunnah(categoryId, data.sunnahId as string, data.title as string);
              }
            },
          },
        });
      },
    );

    return () => {
      subscription.remove();
    };
  }, [navigateToSunnah]);

  // Handle tap on system notification (background / killed)
  const lastNotificationResponse = Notifications.useLastNotificationResponse();
  useEffect(() => {
    if (
      lastNotificationResponse &&
      lastNotificationResponse.actionIdentifier ===
      Notifications.DEFAULT_ACTION_IDENTIFIER
    ) {
      const data = lastNotificationResponse.notification.request.content
        .data as Record<string, unknown> | undefined;
      console.log('notification data 1 = ', data);

      if (data?.categoryId || data?.sunnahId) {
        // Wait 600ms to ensure Expo Router has fully hydrated the navigation state and segmentsRef.
        // Otherwise, it thinks we are at the root and incorrectly pushes a new screen!
        setTimeout(() => {
          const categoryId = (data.categoryId || data.sunnahId) as string;
          navigateToSunnah(categoryId, data.sunnahId as string, data.title as string);
        }, 600);
      }
    }
  }, [lastNotificationResponse, navigateToSunnah]);

  return (
    <ThemeProvider value={colorScheme === "dark" ? DarkTheme : DefaultTheme}>
      <View style={{ flex: 1 }}>
        <Stack>
          <Stack.Screen name="index" options={{ headerShown: false }} />
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen
            name="modal"
            options={{ presentation: "modal", title: "Modal" }}
          />
          <Stack.Screen
            name="reminder/create"
            options={{ presentation: "modal", headerShown: false }}
          />
          <Stack.Screen
            name="reminder/update"
            options={{ presentation: "modal", headerShown: false }}
          />
          <Stack.Screen name="html-viewer" options={{ headerShown: false }} />
          <Stack.Screen name="pdf-viewer" options={{ headerShown: false }} />
          <Stack.Screen
            name="about"
            options={{ presentation: "transparentModal", headerShown: false }}
          />
          <Stack.Screen name="favourites" options={{ headerShown: false }} />
        </Stack>
        <MiniPlayer />
        <DevelopmentAlert
          visible={developmentAlertVisible}
          onClose={() => dispatch(hideDevelopmentAlert())}
        />
      </View>
      <StatusBar style="light" />
    </ThemeProvider>
  );
}

export default function RootLayout() {
  // Explicitly load italic variants so iOS matches them by our chosen alias,
  // bypassing any PostScript name mismatch in the .otf file.
  const [fontsLoaded] = useFonts({
    "Inter-Italic": require("../assets/fonts/Inter-Italic.otf"),
    "Inter-MediumItalic": require("../assets/fonts/Inter-MediumItalic.otf"),
    "Al-Qalam-Quran-Majeed": require("../assets/fonts/Al-Qalam-Quran-Majeed.ttf"),
  });

  useEffect(() => {
    const initAndSync = async () => {
      try {
        await DatabaseService.init();
        store.dispatch(syncFavourites() as any);
        // Background sync if online
        const isOnline = await syncService.isOnline();
        if (isOnline) {
          syncService
            .syncMasterData()
            .catch((e) => console.error("BG Sync failed:", e));
        }
      } catch (e) {
        console.error("Initial DB setup failed:", e);
      }
    };

    if (fontsLoaded) {
      initAndSync();
    }
  }, [fontsLoaded]);

  return (
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <RootLayoutContent />
        <Toast config={toastConfig} />
      </PersistGate>
    </Provider>
  );
}

const styles = StyleSheet.create({
  bannerContainer: {
    width: "94%",
    // minHeight: 90,
    borderRadius: 24,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.5,
    shadowRadius: 15,
    shadowOffset: { width: 0, height: 10 },
    elevation: 10,
    borderWidth: 1,
    borderColor: "rgba(255, 255, 255, 0.1)",
  },
  bannerInner: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 10,
    paddingVertical: 10,
    flex: 1,
  },
  bannerIcon: {
    width: 50,
    height: 50,
    borderRadius: 16,
    marginRight: 14,
    backgroundColor: "#fff",
  },
  bannerContent: {
    flex: 1,
  },
  bannerHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 4,
  },
  bannerTitle: {
    color: "#ffffff",
    fontSize: 16,
    fontWeight: "700",
    flex: 1,
    marginRight: 8,
  },
  bannerBody: {
    color: "rgba(255, 255, 255, 0.85)",
    fontSize: 14,
    lineHeight: 22,
    fontWeight: "500",
  },
  bannerTime: {
    color: "rgba(255, 255, 255, 0.5)",
    fontSize: 12,
    fontWeight: "500",
  },
});
