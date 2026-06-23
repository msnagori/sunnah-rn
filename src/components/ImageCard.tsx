import { IcnHeartSelected, IcnHeartUnselected } from '@/assets/icons';
import images from '@/assets/images/images';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import React from 'react';
import { StyleSheet, TouchableOpacity } from 'react-native';
import { useDispatch } from 'react-redux';
import { Text } from './Text/Text';


interface ImageCardProps {
  id: string; // added id for matching
  title: string;
  imageUrl: string;
  barColor?: string;
  isFavourite?: boolean;
  onFavouritePress?: () => void;
  onPress?: () => void;
}

function ImageCardComponent({ title, imageUrl, onPress, isFavourite, onFavouritePress }: ImageCardProps) {
  const dispatch = useDispatch();
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Image
        source={imageUrl && !imageUrl.includes('localhost') ? imageUrl : images.sunnahPlaceholder}
        placeholder={images.sunnahPlaceholder}
        style={styles.image}
        contentFit="cover"
        transition={200}
        cachePolicy="memory-disk"
        recyclingKey={imageUrl}
        placeholderContentFit='contain'
      />
      <LinearGradient
        colors={['#00683800', '#006838']}
        start={{ x: 0.5, y: 0 }}
        end={{ x: 0.5, y: 1 }}
        style={styles.bottomBar}
      >
        <Text fontFamily='AppleChancery' style={styles.title} numberOfLines={1}>{title}</Text>
      </LinearGradient>
      <TouchableOpacity
        style={styles.heartIcon}
        hitSlop={10}
        onPress={onFavouritePress}
      >
        {isFavourite ? (
          <IcnHeartSelected width={normalize(24)} height={normalize(24)} />
        ) : (
          <IcnHeartUnselected width={normalize(24)} height={normalize(24)} />
        )}
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

export const ImageCard = React.memo(ImageCardComponent);

const styles = StyleSheet.create({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.borderRadius.l,
    overflow: 'hidden',
    flex: 1,
    maxWidth: '48.5%', // Prevent stretching on odd-numbered rows
    aspectRatio: 1, // square cards
    margin: theme.spacing.s,
    borderWidth: 1, // optional, for visual boundary based on image
    borderColor: theme.colors.border,
  },
  image: {
    flex: 1,
    width: '100%',
  },
  bottomBar: {
    paddingVertical: theme.spacing.s,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.s,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: normalize(40)
  },
  title: {
    ...theme.typography.caption,
    fontWeight: '600',
    color: theme.colors.surface,
    fontSize: normalize(18),
    textAlign: 'center',
  },
  heartIcon: {
    position: 'absolute',
    top: normalize(8),
    right: normalize(8),
    alignItems: 'center',
    justifyContent: 'center',
  }
});
