import { IcnInfoWhite } from '@/assets/icons';
import { View } from '@/components';
import { CustomHeader } from '@/components/CustomHeader';
import { EmptyState } from '@/components/EmptyState';
import { SearchBox } from '@/components/SearchBox';
import { SunnahCard } from '@/components/SunnahCard';
import { useDebounce } from '@/hooks/useDebounce';
import { usePushNotification } from '@/hooks/usePushNotification';
import { sunnahRepository } from '@/repositories/SunnahRepository';
import { ApiMethods } from '@/services/api/ApiMethods';
import { colorPrimitives } from '@/theme';
import theme from '@/theme/theme';
import { SunnahItem } from '@/types/sunnah';
import { normalize } from '@/utils';
import { useNetInfo } from '@react-native-community/netinfo';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ActivityIndicator, FlatList, Linking, RefreshControl, StyleSheet } from 'react-native';
import Toast from 'react-native-toast-message';

export default function SunnahScreen() {
  const router = useRouter();
  const lastPushTime = useRef<number>(0);
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [sunnahList, setSunnahList] = useState<SunnahItem[]>([]);
  const [searchQuery, setSearchQuery] = useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);
  const {
    requestPushNotificationPermission,
    hasNotificationPermission,
    getFcmToken,
    // hasPermisison,
    getPermissionStatus,
  } = usePushNotification();

  const netInfo = useNetInfo();

  const fetchSunnah = async (pageNum: number, isRefreshing = false) => {
    if (loading && !isRefreshing) return;

    console.log(`fetchSunnah: page=${pageNum}, isRefreshing=${isRefreshing}, search=${debouncedSearch}`);
    setLoading(true);
    if (isRefreshing || pageNum === 1) {
      setPage(1);
    }

    try {
      const limit = 20;
      const results = await sunnahRepository.getAllSunnahs(pageNum, limit, debouncedSearch);
      const sunnah = results.items;
      console.log(`fetchSunnah results: ${sunnah.length} items, hasMore: ${results.hasMore}`);

      setSunnahList(prev => {
        if (isRefreshing || pageNum === 1) {
          return sunnah;
        }

        // When loading more, we append and deduplicate.
        const newItemsMap = new Map();
        prev.forEach(item => {
          if (item?.id) newItemsMap.set(item.id, item);
        });

        sunnah.forEach(item => {
          if (item?.id) newItemsMap.set(item.id, item);
        });

        return Array.from(newItemsMap.values());
      });

      if (!isRefreshing && pageNum !== 1) {
        setPage(pageNum);
      }

      setHasMore(results.hasMore);
    } catch (error: any) {
      console.log("Failed to fetch sunnah list:", error);
      setHasMore(false);
      Toast.show({
        type: 'error',
        text1: 'Offline Info',
        text2: 'Displaying cached data only',
      });
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useFocusEffect(
    useCallback(() => {
      // Data is managed by the debouncedSearch useEffect on mount
      // and manual refresh/load more.
    }, []),
  );

  // useEffect(() => {
  //   setHasMore(true);
  //   fetchSunnah(1, true);
  // }, []); // Removed because debouncedSearch useEffect runs on mount

  useEffect(() => {
    setHasMore(true);
    fetchSunnah(1, true);
  }, [debouncedSearch]); // Also run when search changes

  const handleRefresh = () => {
    setRefreshing(true);
    setHasMore(true);
    fetchSunnah(1, true);
  };

  const handleLoadMore = () => {
    if (!loading && hasMore && !refreshing) {
      fetchSunnah(page + 1);
    }
  };
  const handleInfoPress = () => {
    router.push('/about');
  };
  useEffect(() => {
    requestNotification();
  }, []);
  const requestNotification = useCallback(async (): Promise<void> => {
    const status = await getPermissionStatus();
    if (status === "DENIED") {
      try {
        await Linking.openSettings();
      } catch {
        console.warn("Unable to open app settings");
      }
      return;
    }
    const isEnable = await requestPushNotificationPermission();
    if (isEnable) {
      setLoading(true);
      const token = await getFcmToken();
      if (token.length > 0) {
        // call register fcm token api here
        try {
          await ApiMethods.registerFcmToken(token);
        } catch (error) {
          console.log("Failed to register FCM token:", error);
        }
      }
      setLoading(false);
    }
  }, []);
  const getBorderColor = (index: number) => {
    const row = Math.floor(index / 2);
    if (row % 2 === 0) {
      return index % 2 === 0 ? '#2E7D32' : '#C9A227';
    } else {
      return index % 2 === 0 ? '#C9A227' : '#2E7D32';
    }
  };
  return (
    <View style={styles.container}>
      <CustomHeader
        title="SUNNAH"
        showLogo={true}
        showBackButton={false}
        rightIcon={<IcnInfoWhite />}
        onRightPress={handleInfoPress}
        showNetworkStatus={true}
      />
      <View style={styles.searchBG}>
        <SearchBox
          placeholder="Search for a sunnah"
          value={searchQuery}
          onChangeText={setSearchQuery}
          variant="light"
        />
        {/* <View style={{ padding: 8, backgroundColor: '#f0f0f0', width: '100%' }}>
          <Text style={{ fontSize: 10, color: 'black' }}>
            {JSON.stringify(netInfo, null, 2)}
          </Text>
        </View> */}
      </View>
      <FlatList
        data={sunnahList}
        keyExtractor={item => item.id}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
        onEndReached={handleLoadMore}
        onEndReachedThreshold={0.5}
        ListFooterComponent={
          loading && !refreshing ? (
            <ActivityIndicator size="small" color={theme.colors.primary} style={{ marginVertical: 20 }} />
          ) : null
        }
        ListEmptyComponent={!loading && !refreshing && sunnahList.length < 1 ? <EmptyState /> : null}
        renderItem={({ item, index }) => (
          <SunnahCard
            item={item}
            borderColor={getBorderColor(index)}
            onPress={() => {
              const now = Date.now();
              if (now - lastPushTime.current < 1000) return;
              lastPushTime.current = now;
              router.push(`/sunnah/${item.id}` as any);
            }}
          />
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  listContainer: {
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.m,
    flexGrow: 1,
  },
  searchBG: {
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: normalize(1),
    borderBottomColor: colorPrimitives.border_CED6E4
  }
});
