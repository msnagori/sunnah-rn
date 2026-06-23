import { IcnDownloadCompleted, IcnDownloadMedia, IcnEyeWhite, IcnHeartSelected, IcnHeartUnselected } from '@/assets/icons';
import { Spacer, Text, View } from '@/components';
import { CustomHeader } from '@/components/CustomHeader';
import { EmptyState } from '@/components/EmptyState';
import { SearchBox } from '@/components/SearchBox';
import { useDebounce } from '@/hooks/useDebounce';
import { ebookRepository } from '@/repositories/EbookRepository';
import { syncService } from '@/services/sync/SyncService';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchEbooks, resetEbookItemState, setEbookItemRefreshing, clearEbookData } from '@/store/slices/ebookItemSlice';
import { toggleFavourite } from '@/store/slices/favouriteSlice';
import theme from '@/theme/theme';
import { EbookDetail } from '@/types/media';
import { backgroundPreloadService } from '@/services/BackgroundPreloadService';
import { normalize } from '@/utils';
import { Feather } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useState } from 'react';
import { ActivityIndicator, FlatList, Modal, ScrollView, StyleSheet, TouchableOpacity } from 'react-native';
import Toast from 'react-native-toast-message';

export default function EBookListScreen() {
  const { categoryId, name } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [searchQuery, setSearchQuery] = useState('');
  const debouncedSearch = useDebounce(searchQuery, 300);
  const [downloadingIds, setDownloadingIds] = useState<string[]>([]);
  const { data: items, loading, refreshing, hasMore, page } = useAppSelector((state) => state.ebookItem);
  const { ids: favoriteIds } = useAppSelector((state) => state.favourite);

  const [selectedEbook, setSelectedEbook] = useState<EbookDetail | null>(null);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const fetchData = useCallback((pageNum: number, isRefreshing = false) => {
    if (isRefreshing) dispatch(setEbookItemRefreshing(true));
    dispatch(fetchEbooks({ page: pageNum, search: debouncedSearch, categoryId: categoryId as string }));
  }, [categoryId, debouncedSearch, dispatch]);

  const handleFavourite = (item: any) => {
    dispatch(toggleFavourite({ item, type: 'ebook' }));
  };

  useEffect(() => {
    dispatch(resetEbookItemState());
    fetchData(1, true);
  }, [debouncedSearch, categoryId, fetchData, dispatch]);

  useEffect(() => {
    return () => {
      dispatch(clearEbookData());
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

  const handleDownload = async (item: EbookDetail) => {
    if (item.localPath) {
      Toast.show({
        type: 'info',
        text1: 'Already Downloaded',
        text2: 'This book is available offline.',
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

      const localPath = await ebookRepository.downloadEbook(item.id);

      if (localPath) {
        dispatch({ type: 'ebookItem/updateEbookDownloadStatus', payload: { id: item.id, localPath } });

        Toast.show({
          type: 'success',
          text1: 'Download Complete',
          text2: 'Book is now available offline.',
        });
      }
    } catch (error) {
      console.error('Download failed:', error);
      Toast.show({
        type: 'error',
        text1: 'Download Failed',
        text2: 'Could not save the book for offline use.',
      });
    } finally {
      setDownloadingIds(prev => prev.filter(id => id !== item.id));
    }
  };

  const renderItem = ({ item }: { item: EbookDetail }) => {
    const isFavorite = favoriteIds.ebook.includes(item.id);

    return (
      <TouchableOpacity
        style={styles.card}
        onPress={() => {
          setSelectedEbook(item);
          setIsModalVisible(true);
        }}
      >
        <TouchableOpacity
          style={styles.readButton}
          onPress={() => {
            setSelectedEbook(item);
            setIsModalVisible(true);
          }}
        >
          <IcnEyeWhite />
        </TouchableOpacity>

        <View style={styles.infoContainer}>
          <Text fontFamily='AppleChancery' style={styles.title} numberOfLines={1}>{item.title}</Text>
          <Text style={styles.author} numberOfLines={1}>{item.description?.length > 0 ? item.description : 'N/A'}</Text>
          {item.totalPDFPages ? <Text style={styles.pages}>{item.totalPDFPages ?? 'N/A'} pages</Text> : null}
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
              <IcnDownloadCompleted fill={theme.colors.primary} />
            ) : (
              <IcnDownloadMedia />
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.downloadButton}
            hitSlop={10}
            onPress={() => handleFavourite(item)}
          >
            {isFavorite ? <IcnHeartSelected fill={theme.colors.primary} /> : <IcnHeartUnselected />}
          </TouchableOpacity>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <CustomHeader title={(name as string) || "Books"} />
      <View style={styles.searchContainer}>
        <SearchBox
          placeholder="Search books..."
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

      {/* Ebook Detail Modal */}
      <Modal
        visible={isModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsModalVisible(false)}
      >
        <View style={modalStyles.overlay}>
          <View style={modalStyles.card}>
            {/* Header */}
            <LinearGradient
              colors={['#006838', '#009444', '#006838']}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              locations={[0, 0.4952, 1]}
              style={modalStyles.header}
            >
              <Text fontFamily='AppleChancery' style={modalStyles.headerTitle}>Book Details</Text>
              <TouchableOpacity
                style={modalStyles.crossButton}
                onPress={() => setIsModalVisible(false)}
                hitSlop={20}
              >
                <Feather name="x" size={24} color="#FFF" />
              </TouchableOpacity>
            </LinearGradient>

            <ScrollView contentContainerStyle={modalStyles.scrollContent} showsVerticalScrollIndicator={false}>
              <View style={modalStyles.section}>
                <Text fontWeight='bold' style={modalStyles.mainTitle}>{selectedEbook?.title}</Text>
                <Spacer height="size8" />
                <Text style={modalStyles.description}>
                  {selectedEbook?.description || 'No description available for this book.'}
                </Text>
              </View>

              <Spacer height="size24" />

              {/* Action Buttons */}
              <View style={modalStyles.actionContainer}>
                <TouchableOpacity
                  style={[modalStyles.actionButton, { backgroundColor: theme.colors.primary }]}
                  onPress={() => {
                    setIsModalVisible(false);
                    if (selectedEbook) {
                      router.push({
                        pathname: '/pdf-viewer',
                        params: {
                          fileUrl: selectedEbook.localPath || selectedEbook.fileUrl,
                          title: selectedEbook.title,
                          id: selectedEbook.id
                        }
                      });
                    }
                  }}
                >
                  <Text fontWeight="medium" style={modalStyles.actionButtonText}>View PDF</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    modalStyles.actionButton,
                    { backgroundColor: theme.colors.secondary },
                    (selectedEbook?.localPath || (selectedEbook && downloadingIds.includes(selectedEbook.id))) && { opacity: 0.7 }
                  ]}
                  disabled={!!(selectedEbook?.localPath || (selectedEbook && downloadingIds.includes(selectedEbook.id)))}
                  onPress={() => {
                    if (selectedEbook) {
                      handleDownload(selectedEbook);
                    }
                  }}
                >
                  {selectedEbook && downloadingIds.includes(selectedEbook.id) ? (
                    <ActivityIndicator size="small" color="#FFF" />
                  ) : selectedEbook?.localPath ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Feather name="check-circle" size={18} color="#FFF" style={{ marginRight: 8 }} />
                      <Text fontWeight="medium" style={modalStyles.actionButtonText}>Downloaded</Text>
                    </View>
                  ) : (
                    <Text fontWeight="medium" style={modalStyles.actionButtonText}>Download PDF</Text>
                  )}
                </TouchableOpacity>
              </View>
            </ScrollView>
          </View>
        </View>
      </Modal>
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
    borderColor: theme.colors.secondary,
    borderRadius: theme.borderRadius.xl,
    padding: theme.spacing.m,
    marginBottom: theme.spacing.m,
  },
  readButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: theme.colors.secondary,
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
  },
  author: {
    fontSize: normalize(14),
    color: theme.colors.text.secondary2,
    marginBottom: 4,
  },
  pages: {
    fontSize: normalize(12),
    color: theme.colors.text.secondary2,
  },
  downloadButton: {
    borderRadius: 18,
    justifyContent: 'center',
    alignItems: 'center',
    marginLeft: theme.spacing.s,
  }
});

const modalStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: normalize(30),
  },
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: normalize(20),
    width: '100%',
    maxHeight: '80%',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 10 },
    shadowOpacity: 0.3,
    shadowRadius: 20,
    elevation: 10,
  },
  header: {
    paddingVertical: normalize(16),
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },
  headerTitle: {
    color: '#FFF',
    fontSize: normalize(24),
    lineHeight: normalize(30),
  },
  crossButton: {
    position: 'absolute',
    right: normalize(16),
    top: normalize(16),
  },
  scrollContent: {
    padding: normalize(24),
  },
  section: {
    marginBottom: normalize(20),
  },
  mainTitle: {
    fontSize: normalize(18),
    color: theme.colors.primary,
    lineHeight: normalize(26),
  },
  description: {
    fontSize: normalize(15),
    color: theme.colors.text.secondary3,
    lineHeight: normalize(22),
  },
  actionContainer: {
    gap: normalize(12),
  },
  actionButton: {
    paddingVertical: normalize(14),
    borderRadius: normalize(12),
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionButtonText: {
    color: '#FFF',
    fontSize: normalize(16),
  },
});
