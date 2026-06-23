import theme from '@/theme/theme';
import { SunnahPoint } from '@/types/sunnah';
import { normalize } from '@/utils';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import * as WebBrowser from 'expo-web-browser';
import React from 'react';
import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from './Text/Text';

interface PointItemProps {
  point: SunnahPoint;
  borderColor: string;
  onNotificationPress?: () => void;
}

export function PointItem({ point, borderColor, onNotificationPress }: PointItemProps) {
  const handlePdfPress = async () => {
    if (point.fileUrl) {
      try {
        await WebBrowser.openBrowserAsync(point.fileUrl);
      } catch (error) {
        Linking.openURL(point.fileUrl);
      }
    }
  };

  const renderContent = () => {
    if (point.type === 'pdf') {
      return (
        <TouchableOpacity style={styles.pdfContainer} onPress={handlePdfPress} activeOpacity={0.7}>
          <MaterialCommunityIcons name="file-pdf-box" size={32} color={theme.colors.error || '#d32f2f'} />
          <View style={styles.pdfInfo}>
            <Text fontWeight="medium" style={styles.pdfTitle}>{point.title || 'PDF Document'}</Text>
            <Text style={styles.pdfFileName}>{point.fileName}</Text>
          </View>
          <Feather name="external-link" size={18} color={theme.colors.secondary} />
        </TouchableOpacity>
      );
    }

    if (point.isMultiTextPoints && point.text && point.text.length > 0) {
      return (
        <View style={styles.multiTextContainer}>
          {point.text.map((t, index) => (
            <View key={index} style={styles.textBlock}>
              {t.arabicText ? <Text fontFamily='Al-Qalam-Quran-Majeed' style={styles.arabicText}>{t.arabicText}</Text> : null}
              {t.text ? <Text style={styles.englishText}>{t.text}</Text> : null}
            </View>
          ))}
        </View>
      );
    }

    // Single text point (or default)
    const firstText = point.text?.[0];
    return (
      <View style={styles.textContainer}>
        {firstText?.arabicText ? <Text fontFamily='Al-Qalam-Quran-Majeed' style={styles.arabicText}>{firstText.arabicText}</Text> : null}
        <Text style={styles.englishText}>{point.title || firstText?.text}</Text>
      </View>
    );
  };

  return (
    <View style={[styles.container, { borderColor }]}>
      <View style={styles.header}>
        <View style={styles.contentArea}>
          {renderContent()}
        </View>

        <TouchableOpacity
          style={styles.notificationButton}
          onPress={onNotificationPress}
          activeOpacity={0.6}
        >
          <MaterialCommunityIcons name="bell-plus-outline" size={24} color={theme.colors.secondary} />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1.5,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.m,
    marginHorizontal: theme.spacing.m,
    marginBottom: theme.spacing.m,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'flex-start',
  },
  contentArea: {
    flex: 1,
    paddingRight: theme.spacing.s,
  },
  notificationButton: {
    padding: theme.spacing.xs,
  },
  textContainer: {
    width: '100%',
  },
  multiTextContainer: {
    width: '100%',
  },
  textBlock: {
    marginBottom: theme.spacing.s,
  },
  arabicText: {
    fontSize: normalize(24),
    textAlign: 'center',
    marginBottom: theme.spacing.s,
    lineHeight: normalize(40),
  },
  englishText: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    textAlign: 'center',
    lineHeight: normalize(22),
  },
  pdfContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: theme.spacing.s,
  },
  pdfInfo: {
    flex: 1,
    marginLeft: theme.spacing.m,
  },
  pdfTitle: {
    ...theme.typography.h3,
    color: theme.colors.text.primary,
    marginBottom: 2,
  },
  pdfFileName: {
    ...theme.typography.caption,
    color: theme.colors.text.secondary,
  }
});
