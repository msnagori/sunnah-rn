import { CustomHeader } from '@/components/CustomHeader';
import { EmptyState } from '@/components/EmptyState';
import { SunnahListItem } from '@/components/SunnahListItem';
import { sunnahRepository } from '@/repositories/SunnahRepository';
import { syncService } from '@/services/sync/SyncService';
import { RootState } from '@/store';
import { useAppDispatch } from '@/store/hooks';
import { clearSunnahDetail, setSunnahDetail } from '@/store/slices/sunnahDetailSlice';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { Stack, useFocusEffect, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useCallback } from 'react';
import { ActivityIndicator, FlatList, StyleSheet, View } from 'react-native';
import { useSelector } from 'react-redux';
import { backgroundPreloadService } from '@/services/BackgroundPreloadService';

export default function SunnahDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();

  const detail = useSelector((state: RootState) => state.sunnahDetail.data);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  useFocusEffect(
    useCallback(() => {
      const loadDetail = async () => {
        if (!id) return;

        // 1. Fetch locally first for instant load
        const localData = await sunnahRepository.getSunnahDetailLocal(id as string);
        if (localData) {
          dispatch(setSunnahDetail(localData));
          setLoading(false);
        } else {
          setLoading(true);
        }

        // 2. Sync in background
        try {
          if (await syncService.isOnline()) {
            await syncService.syncSunnahDetail(id as string);

            // 3. Fetch fresh data after sync
            const freshData = await sunnahRepository.getSunnahDetailLocal(id as string);
            if (freshData) {
              dispatch(setSunnahDetail(freshData));
            } else if (!localData) {
              setError('Sunnah detail not found locally or online.');
            }
          } else if (!localData) {
            setError('Sunnah detail not found locally and you are offline.');
          }
        } catch (err: any) {
          if (!localData) {
            setError(err.message || 'Failed to load sunnah detail');
          }
        } finally {
          setLoading(false);
        }
      };

      loadDetail();

      return () => {
        dispatch(clearSunnahDetail());
        backgroundPreloadService.clearQueue();
      };
    }, [id, dispatch])
  );

  const getBorderColor = (index: number) => {
    //const row = Math.floor(index / 2);
    //if (row % 2 === 0) {
    return index % 2 === 0 ? '#2E7D32' : '#C9A227';
    //}
  };

  /* if (loading && !detail) {
    return (
      <View style={[styles.container, styles.centered]}>
        <ActivityIndicator size="large" color={theme.colors.primary} />
      </View>
    );
  } */

  /* if (error) {
    return (
      <View style={[styles.container, styles.centered]}>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity onPress={() => dispatch(fetchSunnahDetail(id as string))}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  } */

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false, }} />
      <CustomHeader title={detail?.title || 'Sunnah'} />
      <View style={{ flex: 1 }}>
        {loading && !detail ? (
          <View style={[styles.centered]}>
            <ActivityIndicator size="large" color={theme.colors.primary} />
          </View>
        ) : (
          <FlatList
            data={detail?.points || []}
            keyExtractor={item => item.id}
            contentContainerStyle={styles.list}
            renderItem={({ item, index }) => (
              <SunnahListItem
                item={item}
                categoryTitle={detail?.title}
                borderColor={getBorderColor(index)}
                onNotificationPress={() => {
                  router.push({
                    pathname: '/reminder/create' as any,
                    params: {
                      sunnahId: item.id,
                      title: item.title || item.text?.[0]?.text || detail?.title,
                      categoryId: id,
                      categoryTitle: detail?.title || 'Sunnah',
                      body: item?.text?.[0]?.text || '',
                    }
                  });
                }}
              />
            )}
            ListEmptyComponent={
              !loading && detail?.points && detail?.points.length < 1 ? (
                <EmptyState message="No points available for this sunnah." />
              ) : null
            }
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
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  list: {
    paddingBottom: theme.spacing.xl,
    flexGrow: 1,
  },
  headerSection: {
    alignItems: 'center',
    padding: theme.spacing.m,
  },
  icon: {
    width: normalize(80),
    height: normalize(80),
    marginBottom: theme.spacing.m,
    borderRadius: normalize(12),
  },
  sunnahTitle: {
    ...theme.typography.h2,
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: theme.spacing.s,
  },
  description: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    textAlign: 'center',
    marginBottom: theme.spacing.m,
    paddingHorizontal: theme.spacing.m,
  },
  divider: {
    width: '90%',
    height: 1,
    backgroundColor: theme.colors.border || '#eee',
    marginTop: theme.spacing.s,
  },
  errorText: {
    ...theme.typography.body,
    color: theme.colors.error || 'red',
    textAlign: 'center',
    marginBottom: theme.spacing.m,
  },
  retryText: {
    ...theme.typography.body,
    color: theme.colors.primary,
    fontWeight: 'bold',
  },
  emptyContainer: {
    padding: theme.spacing.xl,
    alignItems: 'center',
  },
  emptyText: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
  }
});
