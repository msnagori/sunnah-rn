import { IcnHeartSelected, IcnHeartWhite, IcnShare } from '@/assets/icons';
import { View } from '@/components';
import { CustomHeader } from '@/components/CustomHeader';
import { EmptyState } from '@/components/EmptyState';
import { Text } from '@/components/Text/Text';
import { galleryRepository } from '@/repositories/GalleryRepository';
import { syncService } from '@/services/sync/SyncService';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleFavourite } from '@/store/slices/favouriteSlice';
import { clearGalleryDetail, fetchGalleryDetail } from '@/store/slices/galleryDetailSlice';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { Paths } from 'expo-file-system';
import * as FileSystem from 'expo-file-system/legacy';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Dimensions, Platform, ScrollView, Share, StyleSheet, TouchableOpacity } from 'react-native';
import RNShare from 'react-native-share';
import Toast from 'react-native-toast-message';

const { width } = Dimensions.get('window');

export function GalleryDetailContent() {
  const { id } = useLocalSearchParams();
  const dispatch = useAppDispatch();
  const [isDownloading, setIsDownloading] = useState(false);
  const { data: detail, loading, error } = useAppSelector((state) => state.galleryDetail);
  const { ids: favoriteIds } = useAppSelector((state) => state.favourite);
  const isFavourite = detail ? favoriteIds.gallery.includes(detail.id) : false;

  useEffect(() => {
    if (id) {
      dispatch(fetchGalleryDetail(id as string));
    }
    return () => {
      dispatch(clearGalleryDetail());
    };
  }, [id, dispatch]);

  useEffect(() => {
    if (detail && !detail.localPath && !isDownloading) {
      handleDownload();
    }
  }, [detail]);

  const handleDownload = async () => {
    if (!detail) return;

    const isConnected = await syncService.isOnline();
    if (!isConnected) {
      Toast.show({
        type: 'error',
        text1: 'Offline',
        text2: 'You are not connected to internet, Please check your internet connection and try again.',
      });
      return;
    }

    try {
      setIsDownloading(true);
      const localPath = await galleryRepository.downloadGalleryImage(detail.id);

      if (localPath) {
        dispatch({ type: 'galleryDetail/updateGalleryDownloadStatus', payload: { id: detail.id, localPath } });
      }
    } catch (error) {
      console.log('Download failed:', error);
    } finally {
      setIsDownloading(false);
    }
  };

  if (loading && !detail) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  }

  if (error) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity onPress={() => dispatch(fetchGalleryDetail(id as string))}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!detail && !loading) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <CustomHeader title="Gallery Detail" />
        <EmptyState message="Image not found" />
      </View>
    );
  }

  const handleFavouritePress = () => {
    if (detail) {
      dispatch(toggleFavourite({ item: detail, type: 'gallery' }));
    }
  };

  const handleSharePress = async () => {
    try {
      if (!detail) return;

      const message = `${detail.title}\n\n${detail.description || ''}`;

      let imageUri = detail.localPath;

      // Force download if we don't have a local path yet
      if (!imageUri && detail.imageUrl) {
        try {
          const fileName = detail.imageUrl.split('/').pop() || 'share_image.jpg';
          const tempPath = `${Paths.cache.uri}${fileName}`;
          const { uri } = await FileSystem.downloadAsync(detail.imageUrl, tempPath);
          imageUri = uri;
        } catch (e) {
          console.log("Failed to download image for sharing", e);
        }
      }

      if (!imageUri) {
        // Ultimate fallback if image is totally unavailable
        await Share.share({
          message: `${message}\n\nView here: ${detail.imageUrl}`,
          title: detail.title,
        });
        return;
      }

      if (Platform.OS === 'ios') {
        // iOS supports sharing both text and a local file URI
        await Share.share({
          message: message,
          url: imageUri,
          title: detail.title,
        });
      } else {
        // For Android, react-native-share FileProvider often lacks access to the Document directory.
        // It does, however, have reliable access to the Cache directory.
        // We will copy the file to the cache directory to guarantee successful sharing.
        try {
          const fileName = detail.imageUrl?.split('/').pop() || 'share_temp.jpg';
          const cachePath = `${Paths.cache.uri}share_${fileName}`;

          // Copy the file to the cache directory
          await FileSystem.copyAsync({
            from: imageUri,
            to: cachePath
          });

          // Ensure the URI has a valid scheme
          const formattedUrl = (cachePath.startsWith('http') || cachePath.startsWith('file://') || cachePath.startsWith('content://'))
            ? cachePath
            : `file://${cachePath}`;

          await RNShare.open({
            title: detail.title,
            message: message,
            url: formattedUrl,
            type: 'image/jpeg',
          });
        } catch (err: any) {
          // RNShare throws if the user dismisses the share sheet
          if (err?.message !== 'User did not share') {
            console.log('Error sharing with RNShare:', err);
          }
        }
      }
    } catch (error) {
      console.error('Error sharing gallery detail:', error);
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <CustomHeader
        title={detail?.title || 'Gallery'}
        rightIcon={
          isFavourite ?
            <IcnHeartSelected width={normalize(24)} height={normalize(24)} fill="#FFF" /> :
            <IcnHeartWhite width={normalize(24)} height={normalize(24)} />
        }
        onRightPress={handleFavouritePress}
        rightIcon2={<IcnShare width={normalize(24)} height={normalize(24)} strokeWidth={1.5} />}
        onRightPress2={handleSharePress}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.imageContainer}>
          {detail?.imageUrl ? (
            <Image
              source={detail.localPath || detail.imageUrl}
              style={styles.image}
              contentFit="cover"
              cachePolicy="memory-disk"
              transition={200}
            />
          ) : (
            <View style={styles.imagePlaceholder} />
          )}
        </View>

        <View style={styles.infoSection}>
          <View style={styles.headerRow}>
            <Text style={styles.title}>{detail?.title || 'Gallery Image'}</Text>
          </View>
          <View style={styles.divider} />
          <Text style={styles.description}>{detail?.description || 'No description available for this image.'}</Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  content: {
    paddingBottom: theme.spacing.xl,
  },
  imageContainer: {
    width: width,
    height: width,// * 0.75, // 4:3 aspect ratio
    backgroundColor: '#000',
    justifyContent: 'center',
  },
  image: {
    width: '100%',
    height: '100%',
  },
  imagePlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.border,
  },
  infoSection: {
    padding: theme.spacing.xl,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.m,
  },
  title: {
    ...theme.typography.h2,
    color: theme.colors.text.primary,
    flex: 1,
    marginRight: theme.spacing.m,
    lineHeight: normalize(26),
    fontSize: normalize(20)
  },
  divider: {
    height: 2,
    width: 40,
    backgroundColor: theme.colors.primary,
    marginBottom: theme.spacing.m,
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.text.primary,
    lineHeight: normalize(24),
    fontSize: normalize(14)
  },
  errorText: {
    ...theme.typography.body,
    color: theme.colors.error,
    textAlign: 'center',
    marginBottom: theme.spacing.m,
  },
  retryText: {
    ...theme.typography.h3,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
});
