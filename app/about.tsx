import images from '@/assets/images/images';
import { Spacer, Text, View } from '@/components';
import { AppStoreLink, PlayStoreLink, privacyPolicyURL } from '@/src/constants/constants';
import theme from '@/theme/theme';
import { isiOS, normalize } from '@/utils';
import { getAppVersion } from '@/utils/utils';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { useRouter } from 'expo-router';
import React from 'react';
import { Linking, ScrollView, Share, StyleSheet, TouchableOpacity } from 'react-native';

export default function AboutScreen() {
  const router = useRouter();

  const handleShare = async () => {
    try {
      //const shareLink = Platform.OS === 'ios' ? AppStoreLink : PlayStoreLink;
      if (isiOS) {
        await Share.share({
          message: `Check out Sunnah - The Way of the Best app:\n\nApp Store (for iOS):\n${AppStoreLink}\n\nPlay Store (for Android):\n${PlayStoreLink}`,
          //url: shareLink, // iOS specific
        });
      } else {

        await Share.share({
          message: `Check out Sunnah - The Way of the Best app:\n\nPlay Store (for Android):\n${PlayStoreLink}\n\nApp Store (for iOS):\n${AppStoreLink}`,
        });
      }
    } catch (error) {
      console.log('Error sharing app:', error);
    }
  };

  const handlePrivacyPolicy = () => {
    if (privacyPolicyURL) {
      Linking.openURL(privacyPolicyURL);
    }
  };

  return (
    <View style={styles.overlay}>
      <View style={styles.card}>
        {/* Header */}
        <LinearGradient
          colors={['#006838', '#009444', '#006838']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          locations={[0, 0.4952, 1]}
          style={styles.header}
        >
          <Text fontFamily='AppleChancery' style={styles.headerTitle}>About</Text>
        </LinearGradient>

        <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
          {/* Main Title & Description */}
          <View style={styles.section}>
            <Text fontWeight='bold' style={styles.mainTitle}>Sunnah – The Way of the Best</Text>
            <Spacer height="size8" />
            <Text style={styles.description}>
              Your comprehensive guide to following the blessed traditions of Prophet Muhammad ﷺ
            </Text>
          </View>

          {/* Our Mission */}
          <View style={styles.section}>
            <Text fontWeight="bold" style={styles.sectionTitle}>Our Mission</Text>
            <Spacer height="size8" />
            <Text style={styles.description}>
              We strive to help Muslims around the world learn, understand, and practice the authentic Sunnah of Prophet Muhammad ﷺ in their daily lives. This app serves as your spiritual companion, guiding you through the beautiful practices that bring us closer to Allah (SWT).
            </Text>
          </View>

          {/* What We Offer */}
          <View style={styles.section}>
            <Text fontWeight="bold" style={styles.sectionTitle}>What We Offer</Text>
            <Spacer height="size2" />
            <View style={styles.bulletRow}>
              <Text style={styles.bullet}>•</Text>
              <Text style={styles.description}>Comprehensive Sunnah</Text>
            </View>
          </View>

          <TouchableOpacity
            activeOpacity={1}
            style={{ height: normalize(1), backgroundColor: theme.colors.tileBg, marginVertical: normalize(5) }}
          />
          <View style={styles.buttonRow}>
            <TouchableOpacity hitSlop={10} onPress={handlePrivacyPolicy}>
              <Text fontWeight="medium" style={styles.inlineButtonText}>Privacy Policy</Text>
            </TouchableOpacity>
            <View style={styles.divider} />
            <TouchableOpacity hitSlop={10} onPress={handleShare}>
              <Text fontWeight="medium" style={styles.inlineButtonText}>Share App</Text>
            </TouchableOpacity>
          </View>

          <Spacer height="size24" />

          {/* Branding Footer */}
          <View style={styles.footer}>
            <Image source={images.sunnahLogo} style={styles.logo} contentFit="contain" />

            <Text style={styles.versionText}>{getAppVersion()}</Text>
          </View>
        </ScrollView>

        {/* Close Button */}
        <View style={styles.closeButtonContainer}>
          <TouchableOpacity
            onPress={() => router.back()}
            activeOpacity={0.8}
          >
            <LinearGradient
              colors={['#006838', '#009444', '#006838']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              locations={[0, 0.4952, 1]}
              style={styles.closeButton}
            >
              <Text fontWeight="medium" style={styles.closeButtonText}>Close</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: normalize(75),
    paddingHorizontal: normalize(34)
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: normalize(20),
    width: '100%',
    maxHeight: '90%',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  header: {
    paddingVertical: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerTitle: {
    color: theme.colors.text.light,
    fontSize: normalize(30),
    lineHeight: normalize(36),
  },
  scrollContent: {
    padding: normalize(24),
    paddingBottom: normalize(16),
  },
  section: {
    marginBottom: normalize(10),
  },
  mainTitle: {
    fontSize: normalize(16),
    color: theme.colors.primary,
    lineHeight: normalize(26),
  },
  description: {
    fontSize: normalize(14),
    color: theme.colors.text.secondary3,
    lineHeight: normalize(22),
  },
  sectionTitle: {
    fontSize: normalize(16),
    color: theme.colors.primary,
    marginBottom: normalize(4),
  },
  sectionText: {
    fontSize: normalize(14),
    color: theme.colors.text.secondary2,
    lineHeight: normalize(20),
  },
  bulletRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingLeft: normalize(4),
  },
  bullet: {
    fontSize: normalize(14),
    color: theme.colors.text.secondary2,
    marginRight: normalize(8),
  },
  bulletText: {
    fontSize: normalize(14),
    color: theme.colors.text.secondary2,
  },
  buttonRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    // marginTop: normalize(8),
  },
  inlineButtonText: {
    color: theme.colors.primary,
    fontSize: normalize(16),
  },
  divider: {
    width: 1,
    height: normalize(16),
    backgroundColor: '#D1D5DB',
    marginHorizontal: normalize(12),
  },
  footer: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  logo: {
    width: normalize(80),
    height: normalize(80),
    marginBottom: normalize(8),
  },
  appName: {
    fontSize: normalize(20),
    color: theme.colors.primary,
  },
  appSubtitle: {
    fontSize: normalize(12),
    color: theme.colors.secondary,
    marginTop: normalize(-4),
  },
  versionText: {
    fontSize: normalize(12),
    color: theme.colors.text.secondary,
  },
  closeButtonContainer: {
    padding: normalize(20),
    borderTopWidth: 1,
    borderTopColor: theme.colors.tileBg,
  },
  closeButton: {
    paddingVertical: normalize(14),
    borderRadius: normalize(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  closeButtonText: {
    color: theme.colors.text.light,
    fontSize: normalize(15),
  },
});
