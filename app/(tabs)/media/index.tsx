import { IcnEbook, IcnGallery, IcnHeadphone, IcnHeartWhite } from '@/assets/icons';
import { Spacer, Text, View } from '@/components';
import { CustomHeader } from '@/components/CustomHeader';
import { EmptyState } from '@/components/EmptyState';
import { MediaCard } from '@/components/MediaCard';
import { SearchBox } from '@/components/SearchBox';
import { useDebounce } from '@/hooks/useDebounce';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchAudioCategories, resetAudioState, setAudioRefreshing } from '@/store/slices/audioSlice';
import { fetchEbookCategories, resetEbookState, setEbookRefreshing } from '@/store/slices/ebookSlice';
import { fetchGalleryCategories, resetGalleryState, setGalleryRefreshing } from '@/store/slices/gallerySlice';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { backgroundPreloadService } from '@/services/BackgroundPreloadService';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, TouchableOpacity } from 'react-native';
import Toast from 'react-native-toast-message';

type MediaType = 'audio' | 'ebook' | 'gallery';

export default function MediaScreen() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [activeTab, setActiveTab] = useState<MediaType>('audio');
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);

  // Redux state for each tab
  const audio = useAppSelector((state) => state.audio);
  const ebook = useAppSelector((state) => state.ebook);
  const gallery = useAppSelector((state) => state.gallery);
  const { ids: favoriteIds } = useAppSelector((state) => state.favourite);

  const activeState = activeTab === 'audio' ? audio : activeTab === 'ebook' ? ebook : gallery;

  const fetchData = useCallback((pageNum: number, isRefreshing = false) => {
    if (activeTab === 'audio') {
      if (isRefreshing) dispatch(setAudioRefreshing(true));
      dispatch(fetchAudioCategories({ page: pageNum, search: debouncedSearch }));
    } else if (activeTab === 'ebook') {
      if (isRefreshing) dispatch(setEbookRefreshing(true));
      dispatch(fetchEbookCategories({ page: pageNum, search: debouncedSearch }));
    } else if (activeTab === 'gallery') {
      if (isRefreshing) dispatch(setGalleryRefreshing(true));
      dispatch(fetchGalleryCategories({ page: pageNum, search: debouncedSearch }));
    }
  }, [activeTab, debouncedSearch, dispatch]);

  useFocusEffect(
    useCallback(() => {
      if (activeState.data.length === 0) {
        fetchData(1);
      }
      return () => {
        backgroundPreloadService.clearQueue();
      };
    }, [activeTab, activeState.data.length, fetchData])
  );

  useEffect(() => {
    // Reset and fetch on search change
    if (activeTab === 'audio') dispatch(resetAudioState());
    else if (activeTab === 'ebook') dispatch(resetEbookState());
    else if (activeTab === 'gallery') dispatch(resetGalleryState());

    fetchData(1, true);
  }, [debouncedSearch, activeTab, fetchData, dispatch]);

  useEffect(() => {
    if (activeState.error) {
      Toast.show({
        type: 'error',
        text1: 'Media Error',
        text2: activeState.error,
      });
    }
  }, [activeState.error]);

  const handleRefresh = () => {
    fetchData(1, true);
  };

  const handleLoadMore = () => {
    if (!activeState.loading && activeState.hasMore && !activeState.refreshing) {
      fetchData(activeState.page + 1);
    }
  };

  const TabButton = ({ type, label }: { type: MediaType, label: string }) => {
    const isActive = activeTab === type;

    const renderIcon = () => {
      const color = isActive ? '#fff' : '#99A1AF';
      switch (type) {
        case 'audio': return <IcnHeadphone width={normalize(18)} height={normalize(18)} stroke={color} />;
        case 'ebook': return <IcnEbook width={normalize(18)} height={normalize(18)} stroke={color} />;
        case 'gallery': return <IcnGallery width={normalize(18)} height={normalize(18)} fill={color} />;
      }
    };

    return (
      <TouchableOpacity
        style={[styles.tabButton, isActive && styles.tabButtonActive]}
        onPress={() => setActiveTab(type)}
        activeOpacity={0.7}
      >
        {renderIcon()}
        <Spacer width='size8' />
        <Text fontWeight='medium' style={[styles.tabText, isActive && styles.tabTextActive]}>{label}</Text>
      </TouchableOpacity>
    );
  };
  const handleFavouritePress = () => {
    //dispatch(showDevelopmentAlert());
    router.push('/favourites');
  }
  return (
    <View style={styles.container}>
      <CustomHeader
        title="MEDIA"
        showBackButton={false}
        rightIcon={<IcnHeartWhite width={normalize(28)} height={normalize(28)} />}
        onRightPress={handleFavouritePress}
        showLogo={true}
        showNetworkStatus={true}
      />

      <View style={styles.segmentedControl}>
        <TabButton type="audio" label="Audio" />
        <TabButton type="ebook" label="E-Books" />
        <TabButton type="gallery" label="Gallery" />
      </View>

      <View style={styles.content}>
        <SearchBox
          variant="light"
          placeholder={activeTab === 'gallery' ? 'Search gallery categories...' : activeTab === 'audio' ? 'Search audio categories...' : 'Search ebook categories...'}
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        <Spacer height='size16' />
        <View style={{ flex: 1 }}>
          {(activeState.loading || activeState.refreshing) && activeState.data.length === 0 ? (
            <View style={{
              flex: 1,
              justifyContent: 'center',
              alignItems: 'center',
            }}>
              <ActivityIndicator size="large" color={theme.colors.primary} />
            </View>
          ) : (
            <FlatList
              key={activeTab} // Force re-render when switching column layout
              data={activeState.data as any[]}
              keyExtractor={(item, index) => item.id + index}
              numColumns={1}
              contentContainerStyle={{ paddingBottom: normalize(100), paddingHorizontal: normalize(16), flexGrow: 1 }}
              onRefresh={handleRefresh}
              refreshing={activeState.refreshing}
              onEndReached={handleLoadMore}
              onEndReachedThreshold={0.5}
              ListFooterComponent={
                activeState.loading && !activeState.refreshing ? (
                  <ActivityIndicator size="small" color={theme.colors.primary} style={{ marginVertical: 20 }} />
                ) : null
              }
              ListEmptyComponent={!activeState.loading && !activeState.refreshing && activeState.data.length < 1 ? <EmptyState /> : null}
              renderItem={({ item, index }) => {
                return (
                  <MediaCard
                    item={item}
                    onPress={() => {
                      console.log('activeTab = ', activeTab);

                      router.push({
                        pathname: `/media/${activeTab}/${item.id}` as any,
                        params: { name: (item as any).name }
                      })
                    }}
                  />
                )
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
  segmentedControl: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F3F5',
    height: normalize(50)
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
  },
  tabButtonActive: {
    backgroundColor: theme.colors.secondary, // Now #D9AD56
    borderColor: theme.colors.secondary,
  },
  tabText: {
    ...theme.typography.body,
    color: '#99A1AF',
    fontSize: normalize(16),
    lineHeight: normalize(24)
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    // paddingHorizontal: theme.spacing.m,
    // paddingTop: theme.spacing.m,
  },
});
