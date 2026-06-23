import images from '@/assets/images/images';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { Image } from 'expo-image';
import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './Text/Text';

interface EmptyStateProps {
  message?: string;
  icon?: any;
}

export function EmptyState({ 
  message = "No data found", 
  icon = images.sunnahPlaceholder 
}: EmptyStateProps) {
  return (
    <View style={styles.container}>
      <Image 
        source={icon} 
        style={styles.icon} 
        contentFit="contain"
      />
      <Text style={styles.message}>{message}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: normalize(100),
  },
  icon: {
    width: normalize(120),
    height: normalize(120),
    opacity: 0.6,
  },
  message: {
    ...theme.typography.body,
    color: theme.colors.text.secondary,
    textAlign: 'center',
  },
});
