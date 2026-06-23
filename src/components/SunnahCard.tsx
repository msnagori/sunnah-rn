import images from '@/assets/images/images';
import theme from '@/theme/theme';
import { SunnahItem } from '@/types/sunnah';
import { isIPad, isTablet, normalize } from '@/utils';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from './Text/Text';
import { View } from './View/View';


interface CategoryCardProps {
  item: SunnahItem,
  borderColor?: string,
  onPress?: () => void,
}

function SunnahCardComponent({
  item,
  borderColor,
  onPress
}: CategoryCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, borderColor && { borderColor: borderColor }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconBox}>
        <Image
          source={item.iconUrl && !item.iconUrl.includes('localhost') ? item.iconUrl : images.sunnahPlaceholder}
          placeholder={images.sunnahPlaceholder}
          style={styles.icon}
          contentFit='contain'
          transition={200}
          cachePolicy="memory-disk"
          recyclingKey={item.iconUrl}
          placeholderContentFit='contain'
        />
      </View>
      <Text fontWeight='medium' fontFamily='AppleChancery' style={styles.title} numberOfLines={2}>{item.title}</Text>
    </TouchableOpacity>
  );
}

export const SunnahCard = React.memo(SunnahCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: 'white',
    borderRadius: theme.borderRadius.xl,
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.s,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    maxWidth: '48.5%',
    aspectRatio: 0.95,
    margin: isIPad || isTablet ? theme.spacing.m : theme.spacing.xs,
    borderWidth: normalize(1),
    borderColor: theme.colors.primary
  },
  iconBox: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.l,
    /* width: normalize(86),
    height: normalize(86), */
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: theme.spacing.m,
    overflow: 'hidden',
  },
  icon: {
    height: isIPad || isTablet ? normalize(140) : normalize(86),
    width: isIPad || isTablet ? normalize(140) : normalize(86),

  },
  title: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    textAlign: 'center',
    fontSize: isIPad || isTablet ? normalize(20) : normalize(15),
    lineHeight: isIPad || isTablet ? normalize(30) : normalize(24),
    fontWeight: '500',
    includeFontPadding: false,
    paddingLeft: 4,
    width: "100%"
  }
});
