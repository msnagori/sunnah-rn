import { IcnAudioGreen, IcnPdfOrange } from '@/assets/icons';
import { useAppDispatch } from '@/store/hooks';
import { playTrack } from '@/store/playerSlice';
import theme from '@/theme/theme';
import { SunnahPoint } from '@/types/sunnah';
import { normalize } from '@/utils';
import { Feather } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useRef, useState } from 'react';
import { LayoutAnimation, Platform, Share, StyleSheet, TouchableOpacity, UIManager, View } from 'react-native';
import ReminderButton from './ReminderButton/ReminderButton';
import ShareButton from './ShareButton/ShareButton';
import { Text } from './Text/Text';

// Enable LayoutAnimation on Android
if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

interface SunnahListItemProps {
  item: SunnahPoint;
  categoryTitle?: string;
  borderColor?: string;
  onNotificationPress?: () => void;
  showShare?: boolean;
  notificationIcon?: 'bell' | 'edit';
}

export function SunnahListItem({
  item,
  categoryTitle,
  borderColor = theme.colors.primary,
  onNotificationPress,
  showShare = true,
  notificationIcon = 'bell'
}: SunnahListItemProps) {
  const [expanded, setExpanded] = useState(false);
  const lastPressTime = useRef<number>(0);
  const router = useRouter();
  const dispatch = useAppDispatch();

  const toggleExpand = () => {
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setExpanded(!expanded);
  };

  const handlePress = async () => {
    if (item.type === 'pdf' && item.fileUrl) {
      router.push({
        pathname: '/pdf-viewer',
        params: {
          fileUrl: item.fileUrl,
          title: item.title,
          id: item.id,
          source: 'sunnah',
          initialLocalPath: item.localPath || ''
        }
      });
    } else if (item.type === 'audio' && item.fileUrl) {
      dispatch(playTrack({
        id: item.id,
        title: item.title,
        artist: 'Sunnah',
        fileUrl: item.fileUrl,
        localPath: item.localPath,
        durationString: '0:00',
        source: 'sunnah'
      }));
    } else if (item.type === 'text' && item.isMultiTextPoints) {
      toggleExpand();
    }
  };

  const handleShare = async () => {
    try {
      //let shareText = `${item.title}\n\n`;
      let shareText = `\n${categoryTitle}`
      if (item.title) {
        shareText += `\n\n${item.title}\n\n`;
      } else {
        shareText += `\n\n`;
      }

      // Add text content if it exists
      if (item.text && item.text.length > 0) {
        const formattedText = item.text.map(t => {
          let part = '';
          if (t.arabicText) part += `${t.arabicText}\n\n`;
          if (t.text) part += `${t.text}`;
          return part;
        }).join('\n\n\n');
        shareText += formattedText;
      }

      // Add resource link if it exists (Audio/PDF)
      if (item.fileUrl) {
        const resourcePrefix = item.type === 'audio' ? 'Audio Resource' : 'E-Book Resource';
        shareText += `\n\n${resourcePrefix}: ${item.fileUrl}`;
      }

      // Add footer
      //shareText += `\n\n${categoryTitle || item.title}\nShared by Sunnah App`;
      shareText += `\n\nShared by The Way of the Best ﷺ Sunnah App`;

      await Share.share({
        message: shareText,
        title: categoryTitle,
      });
    } catch (error) {
      console.log('Error sharing:', error);
    }
  };

  const renderContent = () => {
    switch (item.type) {
      case 'pdf':
        return (
          <View style={styles.row}>
            <View style={styles.iconContainer}>
              <IcnPdfOrange width={24} height={24} stroke={borderColor} />
            </View>
            <Text fontWeight="medium" style={styles.titleText}>{item.title}</Text>
          </View>
        );

      case 'audio':
        return (
          <View style={styles.row}>
            <View style={styles.iconContainer}>
              <IcnAudioGreen width={normalize(24)} height={normalize(24)} stroke={borderColor} />
            </View>
            <Text fontWeight="medium" style={styles.titleText}>{item.title}</Text>
          </View>
        );

      case 'text':
        if (item.isMultiTextPoints) {
          return (
            <View>
              <View style={styles.textRow}>
                <Text fontWeight="medium" style={[styles.titleText, { flex: 1 }]}>{item.title}</Text>
                <Feather
                  name={expanded ? "chevron-up" : "chevron-down"}
                  size={20}
                  color={theme.colors.text.secondary}
                  style={styles.chevron}
                />
              </View>

              {expanded && (
                <View style={styles.expandableContent}>
                  {item.text?.map((t, index) => (
                    <View key={index} style={styles.textBlock}>
                      {t.arabicText ? (
                        <Text fontFamily='Al-Qalam-Quran-Majeed' style={styles.arabicText}>{t.arabicText}</Text>
                      ) : null}
                      {t.text ? (
                        <Text style={styles.englishText}>{t.text}</Text>
                      ) : null}
                      {index < item.text.length - 1 && <View style={styles.textDivider} />}
                    </View>
                  ))}
                </View>
              )}
            </View>
          );
        }

        // Single text
        const firstText = item.text?.[0];
        return (
          <View style={styles.textBlock}>
            {firstText?.arabicText ? (
              <Text fontFamily='Al-Qalam-Quran-Majeed' style={styles.arabicText}>{firstText.arabicText}</Text>
            ) : null}
            <Text fontWeight="medium" style={styles.englishText}>{item.title || firstText?.text}</Text>
          </View>
        );

      default:
        return null;
    }
  };

  return (
    <View style={styles.outerContainer}>
      <TouchableOpacity
        style={[styles.container, { borderColor }]}
        onPress={handlePress}
        activeOpacity={1.0}
      >
        <View style={styles.contentContainer}>
          {renderContent()}
        </View>
      </TouchableOpacity>

      {/* Side Actions (Reminder & Share) */}
      <View style={[
        styles.sideButtonsContainer,
        { transform: [{ translateY: showShare ? normalize(-36) : normalize(-16) }] }
      ]}>
        <TouchableOpacity
          onPress={() => {
            const now = Date.now();
            if (now - lastPressTime.current < 1000) return;
            lastPressTime.current = now;
            onNotificationPress?.();
          }}
          activeOpacity={0.6}
          hitSlop={10}
        >
          <ReminderButton color={borderColor} iconType={notificationIcon} />
        </TouchableOpacity>

        {showShare && (
          <TouchableOpacity
            onPress={handleShare}
            activeOpacity={0.6}
            hitSlop={10}
          >
            <ShareButton color={borderColor} />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outerContainer: {
    marginVertical: normalize(10),
    marginHorizontal: normalize(22),
    position: 'relative',
    //paddingRight: normalize(15), // Ensure enough space for buttons

  },
  container: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1.5,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.m,
    minHeight: normalize(90),
    justifyContent: 'center',
  },
  contentContainer: {
    paddingRight: normalize(5),

  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textRow: {
    gap: normalize(8),
    alignItems: 'center',
    // flexDirection: 'row',
  },
  iconContainer: {
    marginRight: theme.spacing.m,
  },
  titleText: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    fontSize: normalize(16),
  },
  chevron: {
    marginLeft: theme.spacing.s,
  },
  expandableContent: {
    marginTop: theme.spacing.m,
    paddingTop: theme.spacing.s,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: theme.colors.border || '#eee',
  },
  textBlock: {
    paddingVertical: theme.spacing.s,
  },
  arabicText: {
    fontSize: normalize(24),
    textAlign: 'center',
    marginBottom: theme.spacing.s,
    lineHeight: Platform.OS === 'ios' ? normalize(50) : normalize(40),
    color: theme.colors.text.primary,
  },
  englishText: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    textAlign: 'center',
    lineHeight: normalize(22),
  },
  textDivider: {
    height: 1,
    backgroundColor: '#F5F5F5',
    marginVertical: theme.spacing.m,
    width: '60%',
    alignSelf: 'center',
  },
  sideButtonsContainer: {
    position: 'absolute',
    right: normalize(-15), // Overlap the edge slightly
    top: '50%',
    gap: normalize(10),
    alignItems: 'center',
    zIndex: 999,
  },
  shareCircle: {
    width: normalize(32),
    height: normalize(32),
    borderRadius: normalize(16),
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  }
});
