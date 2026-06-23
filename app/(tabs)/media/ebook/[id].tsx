import { IcnHeartSelected, IcnHeartWhite } from '@/assets/icons';
import { CustomHeader } from '@/components/CustomHeader';
import { EmptyState } from '@/components/EmptyState';
import { Text } from '@/components/Text/Text';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { fetchEbookDetail, clearEbookDetail } from '@/store/slices/ebookDetailSlice';
import { toggleFavourite } from '@/store/slices/favouriteSlice';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { Stack, useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect } from 'react';
import { ActivityIndicator, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Image } from 'expo-image';
import { Feather, MaterialCommunityIcons } from '@expo/vector-icons';

export default function EbookDetailScreen() {
  const { id } = useLocalSearchParams();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { data: detail, loading, error } = useAppSelector((state) => state.ebookDetail);
  const { ids: favoriteIds } = useAppSelector((state) => state.favourite);
  const isFavourite = detail ? favoriteIds.ebook.includes(detail.id) : false;

  useEffect(() => {
    if (id) {
      dispatch(fetchEbookDetail(id as string));
    }
    return () => {
      dispatch(clearEbookDetail());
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
        <TouchableOpacity onPress={() => dispatch(fetchEbookDetail(id as string))}>
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  if (!detail && !loading) {
     return (
       <View style={styles.container}>
         <Stack.Screen options={{ headerShown: false }} />
         <CustomHeader title="E-Book Detail" />
         <EmptyState message="E-Book not found" />
       </View>
     );
  }

  const handleRead = () => {
    if (detail?.fileUrl) {
      router.push({
        pathname: '/pdf-viewer',
        params: { fileUrl: detail.fileUrl, title: detail.title }
      });
    }
  };

  const handleFavouritePress = () => {
    if (detail) {
      dispatch(toggleFavourite({ item: detail, type: 'ebook' }));
    }
  };

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <CustomHeader 
        title={detail?.title || 'E-Book Detail'} 
        rightIcon={
          isFavourite ? 
          <IcnHeartSelected width={normalize(24)} height={normalize(24)} fill="#FFF" /> :
          <IcnHeartWhite width={normalize(24)} height={normalize(24)} />
        }
        onRightPress={handleFavouritePress}
      />
      
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.coverContainer}>
          {detail?.thumbnailUrl ? (
            <Image 
              source={detail.thumbnailUrl} 
              style={styles.cover} 
              contentFit="contain" 
              cachePolicy="memory-disk"
              transition={200}
            />
          ) : (
            <View style={styles.coverPlaceholder}>
              <MaterialCommunityIcons name="book-open-page-variant" size={80} color={theme.colors.surface} />
            </View>
          )}
        </View>

        <Text style={styles.title}>{detail?.title}</Text>
        {detail?.author && <Text style={styles.author}>By {detail.author}</Text>}
        
        <TouchableOpacity style={styles.readButton} onPress={handleRead}>
          <Feather name="book-open" size={24} color={theme.colors.surface} />
          <Text style={styles.readText}>Read Book</Text>
        </TouchableOpacity>

        <View style={styles.descriptionContainer}>
          <Text style={styles.descriptionTitle}>About this Book</Text>
          <Text style={styles.description}>{detail?.description || 'No description available for this ebook.'}</Text>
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
  coverContainer: {
    width: normalize(160),
    height: normalize(240),
    backgroundColor: theme.colors.background,
    borderRadius: theme.borderRadius.m,
    overflow: 'hidden',
    marginBottom: theme.spacing.xl,
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
  },
  cover: {
    width: '100%',
    height: '100%',
  },
  coverPlaceholder: {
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
  author: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    marginBottom: theme.spacing.xl,
  },
  readButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: theme.colors.primary,
    paddingVertical: theme.spacing.m,
    paddingHorizontal: theme.spacing.xxl,
    borderRadius: theme.borderRadius.xl,
    marginBottom: theme.spacing.xxl,
  },
  readText: {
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
