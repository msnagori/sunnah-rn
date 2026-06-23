import { View } from '@/components';
import { CustomHeader } from '@/components/CustomHeader';
import { EmptyState } from '@/components/EmptyState';
import { SunnahCard } from '@/components/SunnahCard';
import { DatabaseService } from '@/services/DatabaseService';
import theme from '@/theme/theme';
import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { FlatList, RefreshControl, StyleSheet } from 'react-native';

export default function MySunnahScreen() {
  const router = useRouter();
  const [categories, setCategories] = useState<{ categoryId: string; categoryTitle: string; count: number; iconUrl?: string }[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  const loadCategories = useCallback(async () => {
    const data = await DatabaseService.getRemindedCategories();
    if (data) {
      setCategories(data.filter(c => c.categoryTitle != null).map(c => ({
        ...c,
        iconUrl: c.iconUrl || '', // Ensure iconUrl is present for SunnahCard
      })));
    }
    setLoading(false);
  }, []);

  useFocusEffect(useCallback(() => { loadCategories(); }, [loadCategories]));

  const handleRefresh = useCallback(async () => {
    setRefreshing(true);
    await loadCategories();
    setRefreshing(false);
  }, [loadCategories]);

  const getBorderColor = (index: number) => {
    const row = Math.floor(index / 2);
    if (row % 2 === 0) {
      return index % 2 === 0 ? '#2E7D32' : '#C9A227';
    } else {
      return index % 2 === 0 ? '#C9A227' : '#2E7D32';
    }
  };

  const renderItem = ({ item, index }: { item: any; index: number }) => {
    const sunnahItem = {
      id: item.categoryId,
      title: item.categoryTitle,
      iconUrl: item.iconUrl,
    };

    return (
      <SunnahCard
        item={sunnahItem as any}
        borderColor={getBorderColor(index)}
        onPress={() =>
          router.push({
            pathname: '/my-sunnah/[categoryId]' as any,
            params: { categoryId: item.categoryId, categoryTitle: item.categoryTitle },
          })
        }
      />
    );
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="MY SUNNAH" showBackButton={false} showLogo={true} showNetworkStatus={true} />
      {/* Header */}
      {/* <View style={styles.header}>
        <Text style={styles.headerTitle}>MY SUNNAH</Text>
      </View> */}

      {/* {categories.length === 0 ? (
        <View style={styles.emptyState}>
          <Feather name="bell-off" size={48} color={theme.colors.secondary} />
          <Text style={styles.emptyText}>No reminders yet</Text>
          <Text style={styles.emptySubtext}>
            Open a Sunnah, tap the bell icon on any item, and add a reminder.
          </Text>
        </View>
      ) : ( */}
      <FlatList
        data={categories}
        keyExtractor={(item) => item.categoryId}
        numColumns={2}
        contentContainerStyle={styles.listContainer}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
        ListEmptyComponent={!loading && !refreshing && categories.length < 1 ? <EmptyState /> : null}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  header: {
    backgroundColor: theme.colors.primary,
    paddingHorizontal: 24,
    paddingBottom: 20,
    paddingTop: 12,
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#fff',
    letterSpacing: 1,
  },
  listContainer: {
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.m,
    flexGrow: 1,
  },
});
