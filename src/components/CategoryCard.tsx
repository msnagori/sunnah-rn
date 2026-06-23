import images from '@/assets/images/images';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { ImageSourcePropType, StyleSheet, TouchableOpacity } from 'react-native';
import { Text } from './Text/Text';
import { View } from './View/View';


interface CategoryCardProps {
  title: string;
  iconName?: any;
  image?: ImageSourcePropType;
  titleDigits?: string;
  iconColor?: string;
  borderColor?: string;
  onPress?: () => void;
}

export function CategoryCard({
  title,
  iconName,
  image,
  titleDigits,
  iconColor = theme.colors.primary,
  borderColor = theme.colors.primary,
  onPress
}: CategoryCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, { borderColor: borderColor }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconContainer}>
        {image ? (
          <Image
            source={(() => {
              const uri = typeof image === 'string' ? image : (image as any)?.uri;
              if (uri && uri.includes('localhost')) return images.sunnahPlaceholder;
              return image;
            })()}
            placeholder={images.sunnahPlaceholder}
            style={{ height: normalize(68), width: normalize(68) }}
            contentFit='contain'
            transition={300}
            cachePolicy="memory-disk"
            placeholderContentFit='contain'
          />
        ) : iconName ? (
          <MaterialCommunityIcons name={iconName} size={48} color={iconColor} />
        ) : (
          <Image
            source={images.sunnahPlaceholder}
            style={{ height: normalize(68), width: normalize(68) }}
            contentFit='contain'
          />
        )}
      </View>
      <Text fontWeight='medium' style={styles.digitsTitle} numberOfLines={1}>{(titleDigits && Number(titleDigits) > 0) ? titleDigits : ""}
        <Text fontFamily='AppleChancery' style={styles.title} numberOfLines={2}>{` ${title}`}</Text>
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderWidth: 1.5,
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.m,
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    maxWidth: '48.5%', // Prevent stretching on odd-numbered rows
    aspectRatio: 0.9,
    margin: theme.spacing.xs,
  },
  iconContainer: {
    marginBottom: normalize(24),
  },
  title: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    textAlign: 'center',
    fontSize: normalize(16),
    lineHeight: normalize(22)
  },
  digitsTitle: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    textAlign: 'center',
    fontSize: normalize(16),
    lineHeight: normalize(22),
    width: '100%'
  }
});
