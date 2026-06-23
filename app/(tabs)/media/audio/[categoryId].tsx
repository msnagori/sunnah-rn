import { IcnDownloadCompleted, IcnDownloadMedia, IcnHeartSelected, IcnHeartUnselected, IcnPlayWhite } from '@/assets/icons';
import { Text, View } from '@/components';
import { CustomHeader } from '@/components/CustomHeader';
import { EmptyState } from '@/components/EmptyState';
import { SearchBox } from '@/components/SearchBox';
import { useDebounce } from '@/hooks/useDebounce';
import { audioRepository } from '@/repositories/AudioRepository';
import { syncService } from '@/services/sync/SyncService';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { playTrack } from '@/store/playerSlice';
import { clearAudioData, fetchAudioByCategory, resetAudioItemState, setAudioItemRefreshing } from '@/store/slices/audioItemSlice';
import { toggleFavourite } from '@/store/slices/favouriteSlice';
import { backgroundPreloadService } from '@/services/BackgroundPreloadService';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import Toast from 'react-native-toast-message';

export default function AudioListScreen() {
  const { categoryId, name } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);
  const [downloadingIds, setDownloadingIds] = useState<string[]>([]);
  const { data: items, loading, refreshing, hasMore, page } = useAppSelector((state) => state.audioItem);
  const { ids: favoriteIds } = useAppSelector((state) => state.favourite);

  const fetchData = useCallback((pageNum: number, isRefreshing = false) => {
    if (isRefreshing) dispatch(setAudioItemRefreshing(true));
    dispatch(fetchAudioByCategory({ categoryId: categoryId as string, page: pageNum, search: debouncedSearch }));
  }, [categoryId, debouncedSearch, dispatch]);

  const handleFavourite = (item: any) => {
    dispatch(toggleFavourite({ item, type: 'audio' }));
  };

  useEffect(() => {
    dispatch(resetAudioItemState());
    fetchData(1, true);
  }, [debouncedSearch, categoryId, fetchData, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(clearAudioData());
      backgroundPreloadService.clearQueue();
    };
  }, [dispatch]);

  const handleRefresh = () => {
    fetchData(1, true);
  };

  const handleLoadMore = () => {
    if (!loading && hasMore && !refreshing) {
      fetchData(page + 1);
    }
  };
  const handlePlay = (item: any) => {
    if (item.fileUrl) {
      dispatch(playTrack({
        id: item.id,
        title: item.title,
        artist: item.author || item.categoryName || 'Sunnah',
        description: item.description,
        durationString: item.duration,
        fileUrl: item.fileUrl,
        localPath: item.localPath
      }));
    } else {
      router.push(`/media/audio/${item.id}`);
    }
  }
  const handleDownload = async (item: any) => {
    if (item.localPath) {
      Toast.show({
        type: 'info',
        text1: 'Already Downloaded',
        text2: 'This track is available offline.',
      });
      return;
    }

    const isOnline = await syncService.isOnline();
    if (!isOnline) {
      Toast.show({
        type: 'error',
        text1: 'Offline',
        text2: 'You are not connected to internet, Please check your internet connection and try again.',
      });
      return;
    }

    try {
      setDownloadingIds(prev => [...prev, item.id]);

      const localPath = await audioRepository.downloadAudio(item.id);

      if (localPath) {
        // We use a custom action to update state reactively, or we could refetch.
        // For now, let's just show success and we expect the next render to show it's downloaded if we had the reducer
        dispatch({ type: 'audioItem/updateAudioDownloadStatus', payload: { id: item.id, localPath } });

        Toast.show({
          type: 'success',
          text1: 'Download Complete',
          text2: 'Track is now available offline.',
        });
      }
    } catch (error) {
      console.error('Download failed:', error);
      Toast.show({
        type: 'error',
        text1: 'Download Failed',
        text2: 'Could not save the track for offline use.',
      });
    } finally {
      setDownloadingIds(prev => prev.filter(id => id !== item.id));
    }
  };

  const renderItem = ({ item }: { item: any }) => {
    const isFavorite = favoriteIds.audio.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => handlePlay(item)}
      >
        <TouchableOpacity
          style={styles.playButton}
          onPress={() => handlePlay(item)}
        >
          <IcnPlayWhite />
        </TouchableOpacity>

        <View style={styles.infoContainer}>
          <Text fontFamily='AppleChancery' style={styles.title} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.author} numberOfLines={1}>{item.description?.length > 0 ? item.description : 'N/A'}</Text>
          <Text style={styles.duration}>{item.duration}</Text>
        </View>

        <View style={{ gap: 15 }}>
          <TouchableOpacity
            style={styles.downloadButton}
            hitSlop={10}
            onPress={() => !downloadingIds.includes(item.id) && handleDownload(item)}
            disabled={downloadingIds.includes(item.id)}
          >
            {downloadingIds.includes(item.id) ? (
              <ActivityIndicator size="small" color={theme.colors.primary} />
            ) : item.localPath ? (
              <IcnDownloadCompleted />
            ) : (
              <IcnDownloadMedia />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.downloadButton}
            hitSlop={10}
            onPress={() => handleFavourite(item)}
          >
            {isFavorite ? <IcnHeartSelected /> : <IcnHeartUnselected />}
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <CustomHeader title={(name as string) || "Audio tracks"} />
      <View style={styles.searchContainer}>
        <SearchBox
          placeholder="Search audios..."
          value={searchQuery}
          onChangeText={setSearchQuery}
          variant='light'
        />
      </View>
      <View style={{ flex: 1 }}>
        {(loading || refreshing) && items.length === 0 ? (
          <View style={{
            flex: 1,
            justifyContent: 'center',
            alignItems: 'center',
          }}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
          </View>
        ) : (
          <FlatList
            data={items}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.list}
            renderItem={renderItem}
            onRefresh={handleRefresh}
            refreshing={refreshing}
            onEndReached={handleLoadMore}
            onEndReachedThreshold={0.5}
            ListFooterComponent={
              loading && !refreshing ? (
                <ActivityIndicator size="small" color={theme.colors.primary} style={{ marginVertical: 20 }} />
              ) : null
            }
            ListEmptyComponent={!loading && !refreshing && items.length < 1 ? <EmptyState /> : null}
          />
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  searchContainer: {
    // paddingHorizontal: theme.spacing.m,
    // paddingVertical: theme.spacing.m,
    marginBottom: normalize(16)
  },
  list: {
    paddingHorizontal: theme.spacing.m,
    paddingBottom: 100, // Space for mini player
  },
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: theme.colors.primary,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
  },
  playButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: theme.spacing.m,
  },
  infoContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  title: {
    fontSize: normalize(18),
    color: theme.colors.text.primary,
    marginBottom: 4,
    lineHeight: normalize(28)
  },
  author: {
    fontSize: normalize(14),
    color: theme.colors.text.secondary2,
    marginBottom: 4,
  },
  duration: {
    fontSize: normalize(12),
    color: theme.colors.text.secondary,
  },
  downloadButton: {
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: theme.spacing.s,
  }
});
