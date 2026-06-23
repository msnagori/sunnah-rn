import { IcnArrowRightBlack, IcnEbookBold, IcnHeadphoneBold, IcnMediaGreen } from '@/assets/icons';
import images from '@/assets/images/images';
import theme from '@/theme/theme';
import { AudioCategory, EbookCategory, GalleryCategory } from '@/types/media';
import { normalize } from '@/utils';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { Spacer } from './Spacer/Spacer';
import { Text } from './Text/Text';
import { View } from './View/View';

interface CategoryCardProps {
  item: AudioCategory | EbookCategory | GalleryCategory;
  borderColor?: string;
  onPress?: () => void;
}

function MediaCardComponent({
  item,
  onPress
}: CategoryCardProps) {
  const isAudio = 'audioCount' in item;
  const isGallery = 'galleryCount' in item;

  const count = isAudio
    ? (item as AudioCategory).audioCount
    : isGallery
      ? (item as GalleryCategory).galleryCount
      : (item as EbookCategory).ebookCount;

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconBox}>
        <Image
          source={item.iconUrl && !item.iconUrl.includes('localhost') ? item.iconUrl : images.sunnahPlaceholder}
          placeholder={images.sunnahPlaceholder}
          style={styles.iconImg}
          contentFit='cover'
          transition={200}
          cachePolicy="memory-disk"
          recyclingKey={item.iconUrl}
          placeholderContentFit='contain'
        />
      </View>

      <View style={styles.info}>
        <Text fontWeight='medium' fontFamily='AppleChancery' style={styles.title} numberOfLines={1}>
          {item.name}
        </Text>

        <View style={styles.countRow}>
          {isAudio ? (
            <IcnHeadphoneBold width={normalize(16)} height={normalize(16)} stroke={theme.colors.primary} />
          ) : isGallery ? (
            <IcnMediaGreen width={normalize(16)} height={normalize(16)} />
          ) : (
            <IcnEbookBold width={normalize(16)} height={normalize(16)} />
          )}
          <Text fontWeight='medium' style={styles.countText}>
            {count ?? 0}{' '}
            {isAudio
              ? (count === 1 ? 'audio' : 'audios')
              : isGallery
                ? (count === 1 ? 'item' : 'items')
                : (count === 1 ? 'book' : 'books')}
          </Text>
        </View>
      </View>
      <Spacer width='size10' />
      <IcnArrowRightBlack width={normalize(10)} height={normalize(16)} />
    </TouchableOpacity>
  );
}

export const MediaCard = React.memo(MediaCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.tileBg,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.m,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: theme.spacing.m,
  },
  iconBox: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.l,
    width: normalize(74),
    height: normalize(74),
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: theme.spacing.m,
    overflow: 'hidden',
  },
  iconImg: {
    height: normalize(74),
    width: normalize(74),
  },
  info: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    ...theme.typography.h3,
    color: '#1E2939',
    fontSize: normalize(18),
    marginBottom: normalize(6),
    lineHeight: normalize(26)
  },
  countRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: normalize(6),
  },
  countText: {
    ...theme.typography.small,
    color: theme.colors.text.secondary2,
    fontSize: normalize(14),

  }
});
