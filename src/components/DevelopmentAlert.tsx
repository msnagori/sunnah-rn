import images from '@/assets/images/images';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { Image } from 'expo-image';
import React from 'react';
import { Modal, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from './Text/Text';

interface DevelopmentAlertProps {
  visible: boolean;
  onClose: () => void;
}

export const DevelopmentAlert = ({
  visible,
  onClose,
}: DevelopmentAlertProps) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          <View style={styles.content}>
            <View style={styles.logoContainer}>
              <Image
                source={images.sunnahLogo}
                style={styles.logo}
                contentFit="contain"
              />
            </View>
            <Text fontWeight='bold' style={styles.title}>Under Development</Text>
            <Text fontWeight='medium' style={styles.message}>
              This feature is currently under development and will be available soon.
            </Text>
          </View>

          <View style={styles.footer}>
            <TouchableOpacity
              style={styles.button}
              onPress={onClose}
            >
              <Text fontWeight="bold" style={styles.buttonText}>
                Ok
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: normalize(20),
  },
  container: {
    width: '100%',
    backgroundColor: '#fff',
    borderRadius: normalize(20),
    overflow: 'hidden',
  },
  content: {
    padding: normalize(24),
    alignItems: 'center',
  },
  logoContainer: {
    marginBottom: normalize(16),
  },
  logo: {
    width: normalize(120),
    height: normalize(60),
  },
  title: {
    fontSize: normalize(20),
    color: theme.colors.primary,
    marginBottom: normalize(12),
    textAlign: 'center',
  },
  message: {
    fontSize: normalize(16),
    color: theme.colors.text.primary,
    textAlign: 'center',
    lineHeight: normalize(24),
  },
  footer: {
    padding: normalize(20),
    paddingTop: 0,
  },
  button: {
    height: normalize(48),
    borderRadius: normalize(24),
    backgroundColor: theme.colors.primary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: normalize(16),
  },
});
