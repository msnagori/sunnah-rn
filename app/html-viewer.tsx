import { IcnTextSize } from '@/assets/icons';
import { CustomHeader } from '@/components/CustomHeader';
import HtmlViewer from '@/features/HtmlViewer';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { Platform, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function HtmlViewerRoute() {
  const router = useRouter();
  const params = useLocalSearchParams();
  const htmlViewRef = React.useRef<any>(null);

  // Create a mock navigation and route object to support the legacy component interface
  const mockNavigation = {
    goBack: () => router.back(),
  };

  const mockRoute = {
    params: {
      key: params.key || params.fileName,
      fileName: params.fileName,
      themeBackgroundColor: params.themeBackgroundColor || 'white',
    }
  };
  const insets = useSafeAreaInsets();

  const androidVersion =
    Platform.OS === "android" ? Number(Platform.Version) : 0;

  // Apply extra bottom padding only for Android below 14
  const bottomPadding =
    Platform.OS === "android" && androidVersion < 34
      ? insets.bottom
      : 0;
  return (
    <View style={{ flex: 1, backgroundColor: '#fff' }}>
      <Stack.Screen options={{ headerShown: false }} />
      <CustomHeader
        title={params.fileName as string || "Details"}
        rightIcon={<IcnTextSize height={36} width={36} />}
        onRightPress={() => htmlViewRef.current?.toggle()}
        showLangButton={false}
      />
      <HtmlViewer
        ref={htmlViewRef}
        {...({ navigation: mockNavigation, route: mockRoute } as any)}
      />
      <View style={{ marginBottom: bottomPadding }} />
    </View>
  );
}
