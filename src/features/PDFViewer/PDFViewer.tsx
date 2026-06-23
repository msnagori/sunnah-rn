import { IcnDownloadedWhite, IcnDownloadPdfWhite } from '@/assets/icons';
import { Text, View } from '@/components';
import { CustomHeader } from '@/components/CustomHeader';
import { ebookRepository } from '@/repositories/EbookRepository';
import { sunnahRepository } from '@/repositories/SunnahRepository';
import { syncService } from '@/services/sync/SyncService';
import { RootState } from '@/store';
import { updateEbookDownloadStatus } from '@/store/slices/ebookItemSlice';
import { updateProgress } from '@/store/slices/readingProgressSlice';
import { updateSunnahPointDownloadStatus } from '@/store/slices/sunnahDetailSlice';
import { showDevelopmentAlert } from '@/store/slices/uiSlice';
import theme from '@/theme/theme';
import { Feather } from '@expo/vector-icons';
import { Asset } from 'expo-asset';
import { Paths } from 'expo-file-system';
import * as FileSystem from 'expo-file-system/legacy';
import { LinearGradient } from 'expo-linear-gradient';
import { Stack, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, Modal, TextInput, TouchableOpacity } from 'react-native';
import Pdf, { PdfRef } from 'react-native-pdf';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Toast from 'react-native-toast-message';
import { useDispatch, useSelector } from 'react-redux';
import { styles } from './PDFViewer.styles';
export const PDFViewer = () => {
  const dispatch = useDispatch();
  const { fileUrl, title, id, source = 'ebook', initialLocalPath, isFromDurood = "0", assetId } = useLocalSearchParams<{
    fileUrl?: string;
    title: string;
    id: string;
    source: 'ebook' | 'sunnah';
    initialLocalPath?: string;
    isFromDurood: string;
    assetId?: 'durood3' | 'durood4';
  }>();
  const [localUri, setLocalUri] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [isBookmarked, setIsBookmarked] = useState(false);
  const scrollRef = useRef<number>(0);
  const pdfRef = useRef<PdfRef>(null);
  const [totalNoOfPages, setTotalNoOfPages] = useState<number>(0);
  const [currentPageNo, setCurrentPageNo] = useState<number>(1);
  const [progress, setProgress] = useState<number>(0);
  const [isJumpModalVisible, setIsJumpModalVisible] = useState(false);
  const [jumpPageInput, setJumpPageInput] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const insets = useSafeAreaInsets()
  // Progress Tracking
  const progressKey = fileUrl || assetId || '';
  const savedProgress = useSelector((state: RootState) => state.readingProgress.progress[progressKey] || 1);
  const [newlyDownloadedPath, setNewlyDownloadedPath] = useState<string | null>(null);
  const lastActionTime = useRef<number>(0);
  const lastUIUpdateTime = useRef<number>(0);
  const progressTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const reduxDownloadedPath = useSelector((state: RootState) => {
    if (source === 'sunnah') {
      return state.sunnahDetail.data?.points?.find(p => p.id === id)?.localPath;
    }
    return state.ebookItem.data?.find(item => item.id === id)?.localPath;
  });

  // Effective path: prioritize Redux, then local state from current download, then initial param
  const downloadedPath = reduxDownloadedPath || newlyDownloadedPath || initialLocalPath || null;
  const isDownloaded = !!downloadedPath;

  // Use a ref or a one-time state for the initial page to avoid reactive 'page' prop conflicts
  const [initialPage] = useState(savedProgress || 1);

  useEffect(() => {
    if (savedProgress) {
      setCurrentPageNo(savedProgress);
    }
  }, [progressKey]);

  const latestPageRef = useRef<number>(initialPage);

  // Clean up timer on unmount and ensure latest page is saved
  useEffect(() => {
    return () => {
      if (progressTimeout.current) clearTimeout(progressTimeout.current);
      if (progressKey && latestPageRef.current) {
        dispatch(updateProgress({ fileUrl: progressKey, page: latestPageRef.current }));
      }
    };
  }, [progressKey, dispatch]);

  const throttledSetPage = (page: number) => {
    const now = Date.now();
    if (now - lastActionTime.current < 500) return; // Increased to 500ms for extra safety
    lastActionTime.current = now;
    pdfRef.current?.setPage(page);
  };

  const pdfSource = React.useMemo(() => ({
    uri: localUri || '',
    cache: true,
  }), [localUri]);

  useEffect(() => {
    let isActive = true;

    // Reset localUri when fileUrl changes so we don't show the old PDF
    setLocalUri(null);

    const downloadPdf = async () => {
      if (assetId) {
        if (isActive) setLoading(true);
        try {
          const module = assetId === 'durood3'
            ? require('@/assets/pdfs/durood3.pdf')
            : require('@/assets/pdfs/durood4.pdf');

          const asset = Asset.fromModule(module);
          if (!asset.localUri) {
            await asset.downloadAsync();
          }
          if (isActive) {
            setLocalUri(asset.localUri || asset.uri);
          }
        } catch (error) {
          console.error("Asset load error", error);
        } finally {
          if (isActive) setLoading(false);
        }
        return;
      }

      if (downloadedPath) {
        if (isActive) setLocalUri(downloadedPath);
        return;
      }

      if (!fileUrl) return;

      if (fileUrl.startsWith('http')) {
        try {
          if (isActive) setLoading(true);
          const filenameWithQuery = fileUrl.split('/').pop() || 'temp.pdf';
          let filename = filenameWithQuery.split('?')[0];

          // Ensure uniqueness by prefixing with id if available
          if (id) {
            filename = `${id}_${filename}`;
          }

          // Fallback if no extension
          if (!filename.toLowerCase().endsWith('.pdf')) {
            filename += '.pdf';
          }

          const fileUri = `${Paths.cache.uri}${filename}`;

          const fileInfo = await FileSystem.getInfoAsync(fileUri);
          if (fileInfo.exists) {
            if (isActive) {
              setLocalUri(fileUri);
              setLoading(false);
            }
            return;
          }

          const downloadRes = await FileSystem.downloadAsync(fileUrl, fileUri);
          if (isActive) {
            setLocalUri(downloadRes.uri);
          }
        } catch (error) {
          console.log('Download Error:', error);
        } finally {
          if (isActive) setLoading(false);
        }
      } else {
        if (isActive) setLocalUri(fileUrl);
      }
    };

    downloadPdf();

    return () => {
      isActive = false;
    };
  }, [fileUrl, downloadedPath, id]);

  const handleZoom = (type: 'in' | 'out') => {
    Toast.show({
      type: 'info',
      text1: 'Zoom Tip',
      text2: 'Use pinch gestures to zoom the document.',
      position: 'bottom',
    });
  };

  const handleBookmark = () => {
    const newState = !isBookmarked;
    setIsBookmarked(newState);
    Toast.show({
      type: 'success',
      text1: newState ? 'Bookmarked' : 'Bookmark Removed',
      text2: title || 'PDF Document',
      position: 'bottom',
    });
  };

  const handleDownload = async () => {
    if (isDownloaded || isDownloading) return;

    if (!id) {
      dispatch(showDevelopmentAlert());
      return;
    }

    const isOnline = await syncService.isOnline();
    if (!isOnline) {
      Toast.show({
        type: 'error',
        text1: 'Offline',
        text2: 'Please check your internet connection and try again.',
        position: 'bottom',
      });
      return;
    }

    try {
      setIsDownloading(true);
      let localPath: string | null = null;

      if (source === 'sunnah') {
        localPath = await sunnahRepository.downloadSunnahPdf(id);
      } else {
        localPath = await ebookRepository.downloadEbook(id);
      }

      if (localPath) {
        setNewlyDownloadedPath(localPath);
        if (source === 'sunnah') {
          dispatch(updateSunnahPointDownloadStatus({ id, localPath }));
        } else {
          dispatch(updateEbookDownloadStatus({ id, localPath }));
        }

        Toast.show({
          type: 'success',
          text1: 'Download Complete',
          text2: 'Content is now available offline.',
          position: 'bottom',
        });
      }
    } catch (error) {
      console.error('Download failed:', error);
      Toast.show({
        type: 'error',
        text1: 'Download Failed',
        text2: 'Could not save for offline use.',
        position: 'bottom',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const PDFToolbar = () => (
    <View style={styles.toolbar}>
      {/* Zoom placeholders with educational feedback */}
      <TouchableOpacity style={styles.toolbarIconBtn} onPress={() => handleZoom('in')}>
        <Feather name="zoom-in" size={22} color={theme.colors.text.primary} />
      </TouchableOpacity>
      <TouchableOpacity style={styles.toolbarIconBtn} onPress={() => handleZoom('out')}>
        <Feather name="zoom-out" size={22} color={theme.colors.text.primary} />
      </TouchableOpacity>
      {/* Bookmark toggle */}
      <TouchableOpacity style={styles.toolbarIconBtn} onPress={handleBookmark}>
        <Feather
          name={isBookmarked ? "check-square" : "plus-square"}
          size={22}
          color={isBookmarked ? theme.colors.primary : theme.colors.text.primary}
        />
      </TouchableOpacity>
      {/* Native download/sharing */}
      <TouchableOpacity style={styles.toolbarIconBtn} onPress={handleDownload}>
        <Feather name="download" size={22} color={theme.colors.text.primary} />
      </TouchableOpacity>
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <CustomHeader
        title={title || 'PDF Viewer'}
        rightIcon={
          isFromDurood === "1" ? undefined :
            isDownloading ? (
              <ActivityIndicator size="small" color="#fff" />
            ) : isDownloaded ? (
              <IcnDownloadedWhite />
            ) : (
              <IcnDownloadPdfWhite />
            )
        }
        onRightPress={handleDownload}
      />
      {/* <PDFToolbar /> */}
      <View style={styles.viewerContainer}>
        {loading ? (
          <View style={styles.centered}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
          </View>
        ) : localUri ? (
          <Pdf
            ref={pdfRef}
            trustAllCerts={false}
            source={pdfSource}
            page={initialPage}
            maxScale={5.0}
            minScale={1.0}
            enableAntialiasing={true}
            onLoadComplete={(numberOfPages) => {
              //console.log(`Number of pages: ${numberOfPages}`);
              setTotalNoOfPages(numberOfPages);
              setLoading(false);
            }}
            onPageChanged={(page) => {
              setCurrentPageNo(page);
              latestPageRef.current = page;

              // Debounce progress update to avoid flooding Redux/AsyncStorage via redux-persist
              if (progressTimeout.current) clearTimeout(progressTimeout.current);
              progressTimeout.current = setTimeout(() => {
                if (progressKey) {
                  dispatch(updateProgress({ fileUrl: progressKey, page }));
                }
              }, 1500); // Increased to 1.5s for better persistence batching
            }}
            onError={error => {
              console.log(error);
              setLoading(false);
            }}
            horizontal
            enablePaging
            fitPolicy={0} // Fit width
            style={styles.pdf}
          />

        ) : (
          <View style={styles.centered}>
            {/* Fallback UI if no URL */}
          </View>
        )}
      </View>

      {/* Bottom Pagination Bar */}
      {totalNoOfPages > 0 && (
        <LinearGradient
          colors={['#006838', '#009444', '#006838']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[styles.paginationBar, { paddingBottom: insets.bottom }]}
        >
          <View style={styles.paginationBarBG}>
            <TouchableOpacity
              hitSlop={20}
              style={styles.paginationBtn}
              disabled={currentPageNo <= 1}
              onPress={() => {
                if (currentPageNo > 1) {
                  throttledSetPage(currentPageNo - 1);
                }
              }}
            >
              <Feather
                name="chevron-left"
                size={24}
                color={currentPageNo <= 1 ? 'rgba(255,255,255,0.4)' : '#fff'}
              />
              <Text style={[styles.pageText, { color: currentPageNo <= 1 ? 'rgba(255,255,255,0.4)' : '#fff', marginLeft: 1 }]}>
                Prev
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              hitSlop={20}
              onPress={() => {
                setJumpPageInput(currentPageNo.toString());
                setIsJumpModalVisible(true);
              }}
            >
              <Text style={[styles.pageText, { width: 120, textAlign: 'center' }]} fontWeight='bold'>
                {currentPageNo}<Text style={styles.pageText}> / {totalNoOfPages}</Text>
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              hitSlop={20}
              style={styles.paginationBtn}
              disabled={currentPageNo >= totalNoOfPages}
              onPress={() => {
                if (currentPageNo < totalNoOfPages) {
                  throttledSetPage(currentPageNo + 1);
                }
              }}
            >
              <Text style={[styles.pageText, { color: currentPageNo >= totalNoOfPages ? 'rgba(255,255,255,0.4)' : '#fff', marginRight: 4 }]}>
                Next
              </Text>
              <Feather
                name="chevron-right"
                size={24}
                color={currentPageNo >= totalNoOfPages ? 'rgba(255,255,255,0.4)' : '#fff'}
              />
            </TouchableOpacity>
          </View>
        </LinearGradient>
      )}

      {/* Jump to Page Modal */}
      <Modal
        visible={isJumpModalVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setIsJumpModalVisible(false)}
      >
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Go to Page</Text>
            <TextInput
              style={styles.pageInput}
              keyboardType="number-pad"
              value={jumpPageInput}
              onChangeText={setJumpPageInput}
              autoFocus
              selectTextOnFocus
            />
            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: '#F0F0F0' }]}
                onPress={() => setIsJumpModalVisible(false)}
              >
                <Text style={[styles.modalBtnText, { color: '#666' }]}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={[styles.modalBtn, { backgroundColor: theme.colors.primary }]}
                onPress={() => {
                  const page = parseInt(jumpPageInput);
                  if (page >= 1 && page <= totalNoOfPages) {
                    pdfRef.current?.setPage(page);
                    setCurrentPageNo(page);
                    if (progressKey) {
                      dispatch(updateProgress({ fileUrl: progressKey, page }));
                    }
                    setIsJumpModalVisible(false);
                  }
                }}
              >
                <Text style={[styles.modalBtnText, { color: '#FFF' }]}>Go</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* <View style={{ marginBottom: useSafeAreaInsets().bottom }} /> */}
    </View>
  );
};
{/* <PdfView
  uri={localUri}
  style={styles.pdf}
  onLoadComplete={(numberOfPages) => {
    console.log(`Number of pages: ${numberOfPages}`);
  }}
  onError={(error) => {
    console.log('PDF Error:', error);
  }}
/> */}