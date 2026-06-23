import { IcnHeartSelected, IcnHeartWhite } from '@/assets/icons';
import { CustomHeader } from '@/components/CustomHeader';
import { EmptyState } from '@/components/EmptyState';
import { Text } from '@/components/Text/Text';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { playTrack } from '@/store/playerSlice';
import { clearAudioDetail, fetchAudioDetail } from '@/store/slices/audioDetailSlice';
import { toggleFavourite } from '@/store/slices/favouriteSlice';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';

export default function AudioDetailScreen() {
  const { id } = useLocalSearchParams();
  const dispatch = useAppDispatch();
  const { data: detail, loading, error } = useAppSelector((state) => state.audioDetail);
  const { ids: favoriteIds } = useAppSelector((state) => state.favourite);
  const isFavourite = detail ? favoriteIds.audio.includes(detail.id) : false;

  useEffect(() => {
    if (id) {
      dispatch(fetchAudioDetail(id as string));
    }
    return () => {
      dispatch(clearAudioDetail());
    };
  }, [id, dispatch]);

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
        <TouchableOpacity onPress={() => dispatch(fetchAudioDetail(id as string))}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!detail && !loading) {
    return (
      <View style={styles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <CustomHeader title="Audio Detail" />
        <EmptyState message="Audio not found" />
      </View>
    );
  }

  const handlePlay = () => {
    if (detail) {
      dispatch(playTrack({
        id: detail.id,
        title: detail.title,
        artist: detail.categoryName || 'Sunnah',
        description: detail.description,
        fileUrl: detail.fileUrl,
        durationString: detail.duration || '0:00'
      }));
    }
  };

  const handleFavouritePress = () => {
    if (detail) {
      dispatch(toggleFavourite({ item: detail, type: 'audio' }));
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <CustomHeader
        title={detail?.title || 'Audio Detail'}
        rightIcon={
          isFavourite ?
            <IcnHeartSelected width={normalize(24)} height={normalize(24)} fill="#FFF" /> :
            <IcnHeartWhite width={normalize(24)} height={normalize(24)} />
        }
        onRightPress={handleFavouritePress}
      />

      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.artworkContainer}>
          {detail?.thumbnailUrl ? (
            <Image
              source={detail.thumbnailUrl}
              style={styles.artwork}
              cachePolicy="memory-disk"
              contentFit="cover"
              transition={200}
            />
          ) : (
            <View style={styles.artworkPlaceholder}>
              <MaterialCommunityIcons name="music-note" size={60} color={theme.colors.surface} />
            </View>
          )}
        </View>

        <Text style={styles.title}>{detail?.title}</Text>
        {detail?.categoryName && <Text style={styles.category}>{detail.categoryName}</Text>}

        <TouchableOpacity style={styles.playButton} onPress={handlePlay}>
          <MaterialCommunityIcons name="play" size={32} color={theme.colors.surface} />
          <Text style={styles.playText}>Play Now</Text>
        </TouchableOpacity>

        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionTitle}>Description</Text>
          <Text style={styles.description}>{detail?.description || 'No description available for this audio.'}</Text>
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
    padding: theme.spacing.xl,
    alignItems: 'center',
  },
  artworkContainer: {
    width: normalize(200),
    height: normalize(200),
    borderRadius: theme.borderRadius.xl,
    overflow: 'hidden',
    marginBottom: theme.spacing.xl,
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 5,
  },
  artwork: {
    width: '100%',
    height: '100%',
  },
  artworkPlaceholder: {
    width: '100%',
    height: '100%',
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    ...theme.typography.h2,
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing.s,
  },
  category: {
    ...theme.typography.body,
    color: theme.colors.primary,
    marginBottom: theme.spacing.xl,
  },
  playButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.xxl,
    borderRadius: 100,
    marginBottom: theme.spacing.xxl,
  },
  playText: {
    ...theme.typography.h3,
    color: theme.colors.surface,
    marginLeft: theme.spacing.s,
  },
  descriptionContainer: {
    width: '100%',
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    paddingTop: theme.spacing.xl,
  },
  descriptionTitle: {
    ...theme.typography.h3,
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.m,
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    lineHeight: 24,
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
  },
});
