import { Spacer, View } from '@/components';
import { CustomHeader } from '@/components/CustomHeader';
import { EmptyState } from '@/components/EmptyState';
import { ImageCard } from '@/components/ImageCard';
import { SearchBox } from '@/components/SearchBox';
import { useDebounce } from '@/hooks/useDebounce';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { toggleFavourite } from '@/store/slices/favouriteSlice';
import { fetchGalleryByCategory, resetGalleryItemState, setGalleryItemRefreshing, clearGalleryData } from '@/store/slices/galleryItemSlice';
import { backgroundPreloadService } from '@/services/BackgroundPreloadService';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet } from 'react-native';

export default function GalleryListScreen() {
  const { categoryId, name } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);

  const { data: items, loading, refreshing, hasMore, page, error } = useAppSelector((state) => state.galleryItem);
  const { ids: favoriteIds } = useAppSelector((state) => state.favourite);

  const fetchData = useCallback((pageNum: number, isRefreshing = false) => {
    if (isRefreshing) dispatch(setGalleryItemRefreshing(true));
    dispatch(fetchGalleryByCategory({
      page: pageNum,
      search: debouncedSearch,
      categoryId: categoryId as string
    }));
  }, [categoryId, debouncedSearch, dispatch]);

  useEffect(() => {
    dispatch(resetGalleryItemState());
    fetchData(1, true);
  }, [debouncedSearch, categoryId, fetchData, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(clearGalleryData());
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

  const handleFavouritePress = () => {
    router.push('/favourites');
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <CustomHeader
        title={(name as string) || "Gallery"}
        //rightIcon={<IcnHeartWhite width={normalize(24)} height={normalize(24)} />}
        onRightPress={handleFavouritePress}
      />

      <View style={styles.content}>
        <SearchBox
          variant="light"
          placeholder="Search gallery..."
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Spacer height='size16' />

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
              numColumns={2}
              contentContainerStyle={styles.list}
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
              renderItem={({ item }) => {
                const isFavourite = favoriteIds.gallery.includes(item.id);
                return (
                  <ImageCard
                    id={item.id}
                    title={item.title}
                    imageUrl={item.thumbnailUrl || item.imageUrl}
                    isFavourite={isFavourite}
                    onFavouritePress={() => dispatch(toggleFavourite({ item, type: 'gallery' }))}
                    onPress={() => router.push(`/media/gallery/detail/${item.id}` as any)}
                  />
                );
              }}
            />
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  content: {
    flex: 1,
  },
  list: {
    paddingHorizontal: normalize(16),
    paddingBottom: normalize(100),
    flexGrow: 1,
  }
});
