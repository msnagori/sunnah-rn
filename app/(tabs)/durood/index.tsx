import { DuroodCard } from '@/components/DuroodCard';
import theme from '@/theme/theme';
import { useRouter } from 'expo-router';
import React from 'react';
import { Image, ScrollView, StyleSheet, View } from 'react-native';

import images from '@/assets/images/images';
import { CustomHeader } from '@/components/CustomHeader';

export default function DuroodScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <CustomHeader title="DUROOD" showBackButton={false} showLogo={true} showNetworkStatus={true} />
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <DuroodCard
          title="99 Durood"
          subtitle="A collection of 99 Durood upon Rasulullah ﷺ"
          approxTime="Approx. 15 mins"
          image={images.img99durood}
          borderColor={theme.colors.primary}
          onPress={() => router.push({
            pathname: '/html-viewer' as any,
            params: {
              fileName: '99 Durood',
              themeBackgroundColor: 'white',
              key: '99 Durood'
            }
          })}
        />
        <DuroodCard
          title="40 Durood"
          subtitle="A collection of 40 Durood upon Rasulullah ﷺ"
          approxTime="Approx. 15 mins"
          image={images.img40durood}
          borderColor={theme.colors.secondary}
          onPress={() => router.push({
            pathname: '/html-viewer' as any,
            params: {
              fileName: '40 Durood',
              themeBackgroundColor: 'white',
              key: '40 Durood'
            }
          })}
        />
        <DuroodCard
          title="Al - Salawát Al – Shamá’iliyyah"
          subtitle="Salutations Upon The Prophet Composed With His  Sublime Qualities "
          approxTime="Approx. 18 mins"
          image={images.imgDurood3}
          borderColor={theme.colors.primary}
          onPress={() => {
            router.push({
              pathname: '/pdf-viewer',
              params: { assetId: 'durood3', title: "Al - Ṣalawāt Al – Shamā’iliyyah", isFromDurood: "1" }
            });
          }}
        />
        <DuroodCard
          title="Salawát Of The Awliyá"
          subtitle="A collection of Durūds on the Best of Allāh's Creation"
          approxTime="Approx. 20 mins"
          image={images.imgDurood4}
          borderColor={theme.colors.secondary}
          onPress={() => {
            router.push({
              pathname: '/pdf-viewer',
              params: { assetId: 'durood4', title: "Salawát Of The Awliyá", isFromDurood: "1" }
            });
          }}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  scrollContent: {
    padding: theme.spacing.m,
  }
});
