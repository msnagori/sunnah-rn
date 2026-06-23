import { IcnArrowBackWhite, IcnArWhite, IcnEnWhite } from "@/assets/icons";
import theme from "@/theme/theme";
import { normalize } from "@/utils";
import { useRouter } from "expo-router";
import React, { ReactNode } from "react";
import { Modal, StatusBar, StyleSheet, TouchableOpacity } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { Text } from "./Text/Text";
import { View } from "./View/View";

import images from "@/assets/images/images";
import { useAppDispatch, useAppSelector } from "@/store/hooks";
import { setLanguage } from "@/store/slices/languageSlice";
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { useNetInfo } from '@react-native-community/netinfo';
import { BlurView } from 'expo-blur';
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";

export type CustomHeaderProps = {
  title: string;
  onRightPress?: () => void;
  rightIcon?: ReactNode;
  onRightPress2?: () => void;
  rightIcon2?: ReactNode;
  backgroundColor?: string;
  showBackButton?: boolean;
  showLangButton?: boolean;
  showLogo?: boolean;
  onBackPress?: () => void;
  showNetworkStatus?: boolean;
};

export function CustomHeader({
  title,
  onRightPress,
  rightIcon,
  onRightPress2,
  rightIcon2,
  backgroundColor = theme.colors.primary,
  showBackButton = true,
  showLangButton = false,
  showLogo = false,
  onBackPress,
  showNetworkStatus = false,
}: CustomHeaderProps) {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const currentLanguage = useAppSelector((state) => state.language.language);
  const handleLogoPress = () => {
    router.push("/about");
  };

  const [isNetworkModalVisible, setIsNetworkModalVisible] = React.useState(false);

  const netInfo = useNetInfo();

  const getNetworkStatus = () => {
    if (netInfo.type === 'unknown' || netInfo.isConnected === null) return null;

    if (netInfo.isConnected === false || netInfo.isInternetReachable === false) {
      return { icon: 'wifi-strength-off-outline', color: '#FFF' }; // Red
    }
    console.log('netInfo.details', JSON.stringify(netInfo));

    if (netInfo.details) {
      if ('downlink' in netInfo.details) {
        // Cellular Android
        const speed = netInfo.details.downlink as number;
        if (speed < 0.5) return { icon: 'wifi-strength-1', color: '#FFF' };
        if (speed < 2) return { icon: 'wifi-strength-2', color: '#FFF' };
      } else if ('linkSpeed' in netInfo.details) {
        // WiFi Android
        const speed = netInfo.details.linkSpeed as number;
        if (speed < 10) return { icon: 'wifi-strength-1', color: '#FFF' };
        if (speed < 30) return { icon: 'wifi-strength-2', color: '#FFF' };
      } else if ('cellularGeneration' in netInfo.details) {
        // Cellular iOS
        const gen = netInfo.details.cellularGeneration;
        if (gen === '2g') return { icon: 'wifi-strength-1', color: '#FFF' };
        if (gen === '3g') return { icon: 'wifi-strength-2', color: '#FFF' };
      }
    }

    return { icon: 'wifi-strength-4', color: '#FFF' }; // Green
  };

  const networkStatus = showNetworkStatus ? getNetworkStatus() : null;
  return (
    <LinearGradient
      colors={["#006838", "#009444", "#006838"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={[styles.container, { paddingTop: insets.top }]}
    >
      <StatusBar
        barStyle="light-content"
        backgroundColor="transparent"
        translucent={true}
      />
      <View style={[styles.headerContent, { backgroundColor: "transparent" }]}>
        {/* Left Action - Back Button or Empty Space */}
        <View style={styles.leftRightContainer}>
          {showBackButton ? (
            <TouchableOpacity
              style={styles.leftRightContainer}
              onPress={() => (onBackPress ? onBackPress() : router.back())}
              activeOpacity={0.7}
              hitSlop={20}
            >
              <IcnArrowBackWhite height={28} width={28} />
              {/* <Feather name="chevron-left" size={28} color={theme.colors.surface} /> */}
            </TouchableOpacity>
          ) : showLogo ? (
            <TouchableOpacity
              style={[styles.leftRightContainer, { marginLeft: normalize(16) }]}
              onPress={handleLogoPress}
              activeOpacity={0.7}
              hitSlop={20}
            >
              <Image source={images.appLogoNav} style={styles.appLogoNav} />
            </TouchableOpacity>
          ) : null}
        </View>

        {/* Center - Title */}
        <View style={styles.titleContainer}>
          <Text fontWeight="extraBold" style={styles.title} numberOfLines={1}>
            {title}
          </Text>
        </View>

        {/* Right Action - Dynamic */}
        <View style={styles.rightContainer}>
          {showLangButton && (
            <View style={styles.langBG}>
              <TouchableOpacity
                onPress={() => dispatch(setLanguage("en"))}
                activeOpacity={0.7}
                style={[
                  styles.langBtn,
                  currentLanguage === "en" && styles.langBtnActive,
                ]}
              >
                <IcnEnWhite />
              </TouchableOpacity>
              <TouchableOpacity
                onPress={() => dispatch(setLanguage("ar"))}
                activeOpacity={0.7}
                style={[
                  styles.langBtn,
                  currentLanguage === "ar" && styles.langBtnActive,
                ]}
              >
                <IcnArWhite />
              </TouchableOpacity>
            </View>
          )}
          {showNetworkStatus && networkStatus && (
            <TouchableOpacity
              style={styles.iconButton}
              activeOpacity={0.7}
              onPress={() => setIsNetworkModalVisible(true)}
            >
              <MaterialCommunityIcons name={networkStatus.icon as any} size={24} color={networkStatus.color} />
            </TouchableOpacity>
          )}
          {rightIcon && (
            <TouchableOpacity
              onPress={onRightPress}
              activeOpacity={0.7}
              style={styles.iconButton}
            >
              {rightIcon}
            </TouchableOpacity>
          )}
          {rightIcon2 && (
            <TouchableOpacity
              onPress={onRightPress2}
              activeOpacity={0.7}
              style={styles.iconButton}
            >
              {rightIcon2}
            </TouchableOpacity>
          )}
        </View>
      </View>

      <Modal
        visible={isNetworkModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setIsNetworkModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setIsNetworkModalVisible(false)}
        >
          <BlurView intensity={80} tint="dark" style={styles.modalContent}>
            <Text style={styles.modalTitle}>Network Status</Text>

            <View style={styles.modalItem}>
              <MaterialCommunityIcons name="wifi-strength-4" size={24} color="#fff" />
              <Text style={styles.modalText}>Online</Text>
            </View>
            <View style={styles.modalItem}>
              <MaterialCommunityIcons name="wifi-strength-2" size={24} color="#fff" />
              <Text style={styles.modalText}>Poor Connection</Text>
            </View>
            <View style={styles.modalItem}>
              <MaterialCommunityIcons name="wifi-strength-1" size={24} color="#fff" />
              <Text style={styles.modalText}>Very Poor Connection</Text>
            </View>
            <View style={styles.modalItem}>
              <MaterialCommunityIcons name="wifi-strength-off-outline" size={24} color="#fff" />
              <Text style={styles.modalText}>Offline</Text>
            </View>
          </BlurView>
        </TouchableOpacity>
      </Modal>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  headerContent: {
    height: 56, // Native iOS/Android header height equivalent
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: normalize(8),
  },
  leftRightContainer: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  rightContainer: {
    minWidth: 48,
    height: 48,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
  },
  iconButton: {
    width: 40,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
  },
  titleContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 8,
  },
  title: {
    color: "#fff",
    fontSize: normalize(24),
    lineHeight: normalize(30),
  },
  langBG: {
    height: normalize(40),
    width: normalize(84),
    borderRadius: normalize(20),
    backgroundColor: theme.colors.primary,
    marginRight: normalize(10),
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: normalize(4),
  },
  langBtn: {
    height: normalize(32),
    width: normalize(32),
    alignItems: "center",
    justifyContent: "center",
    borderRadius: normalize(16),
    backgroundColor: "transparent",
  },
  langBtnActive: {
    backgroundColor: "#D9AD56",
  },
  appLogoNav: {
    height: normalize(40),
    width: normalize(40),
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.2)',
    justifyContent: 'flex-start',
    alignItems: 'flex-end',
  },
  modalContent: {
    marginTop: normalize(90),
    marginRight: normalize(16),
    borderRadius: normalize(16),
    padding: normalize(20),
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.15)',
  },
  modalTitle: {
    color: '#FFFFFF',
    fontSize: normalize(16),
    fontWeight: 'bold',
    marginBottom: normalize(16),
  },
  modalItem: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(12),
  },
  modalText: {
    color: '#FFFFFF',
    fontSize: normalize(14),
    marginLeft: normalize(12),
    fontWeight: '500'
  },
});
