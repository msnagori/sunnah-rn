import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import React from 'react';
import { ImageSourcePropType, StyleSheet, TouchableOpacity } from 'react-native';
import { Spacer } from './Spacer/Spacer';
import { Text } from './Text/Text';
import { View } from './View/View';

interface DuroodCardProps {
  title: string;
  subtitle: string;
  approxTime: string;
  image: ImageSourcePropType;
  borderColor?: string;
  onPress?: () => void;
}

export function DuroodCard({
  title,
  subtitle,
  approxTime,
  image,
  borderColor = theme.colors.primary,
  onPress
}: DuroodCardProps) {
  return (
    <TouchableOpacity
      style={[styles.card, { borderColor: borderColor }]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {/* Artwork Left */}
      <View style={styles.imageContainer}>
        <Image
          source={image}
          style={styles.artwork}
          contentFit="contain"
        />
      </View>

      {/* Content Middle */}
      <View style={styles.contentContainer}>
        <Text style={styles.title} fontFamily="AppleChancery">{title}</Text>
        <Spacer height="size8" />
        <Text numberOfLines={2} style={styles.subtitle}>{subtitle}</Text>
        <Spacer height="size4" />

        <View style={styles.timeContainer}>
          <MaterialCommunityIcons name="clock-outline" size={16} color={theme.colors.text.secondary} />
          <Spacer width="size4" />
          <Text style={styles.timeText}>{approxTime}</Text>
        </View>
      </View>

      {/* Arrow Right */}
      <View style={styles.arrowContainer}>
        <Feather name="chevron-right" size={24} color={theme.colors.text.primary} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#F3F4F6', // Lighter background as seen in image
    borderWidth: 1,
    borderRadius: normalize(20),
    padding: normalize(16),
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: theme.spacing.s,
    width: '100%',
  },
  imageContainer: {
    marginRight: normalize(16),
  },
  artwork: {
    width: normalize(90),
    height: normalize(90),
  },
  contentContainer: {
    flex: 1,
  },
  title: {
    fontSize: normalize(25),
    color: theme.colors.text.primary,
    lineHeight: normalize(34),
  },
  subtitle: {
    fontSize: normalize(14),
    color: theme.colors.text.secondary2,
    lineHeight: normalize(18),
  },
  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  timeText: {
    fontSize: normalize(13),
    color: theme.colors.text.secondary2,
    // textDecorationLine: 'underline',

  },
  arrowContainer: {
    marginLeft: normalize(8),
  },
});
