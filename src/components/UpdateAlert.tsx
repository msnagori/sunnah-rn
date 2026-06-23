import images from '@/assets/images/images';
import theme from '@/theme/theme';
import { normalize } from '@/utils';
import { Image } from 'expo-image';
import React from 'react';
import { Modal, ScrollView, StyleSheet, TouchableOpacity, View } from 'react-native';
import { Text } from './Text/Text';

interface UpdateAlertProps {
  visible: boolean;
  title: string;
  message: string;
  isMandatory: boolean;
  onUpdate: () => void;
  onCancel?: () => void;
}

export const UpdateAlert = ({
  visible,
  title,
  message,
  isMandatory,
  onUpdate,
  onCancel,
}: UpdateAlertProps) => {
  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.overlay}>
        <View style={styles.container}>
          {/* Header */}
          {/* <View style={styles.header}>
            <Text fontWeight="bold" style={styles.headerTitle}>
              {title}
            </Text>
          </View> */}

          <ScrollView contentContainerStyle={styles.content}>



            {/* Logo */}
            <View style={styles.logoContainer}>
              <Image
                source={images.sunnahLogo}
                style={styles.logo}
                contentFit="contain"
              />
            </View>
            <Text fontWeight='medium' style={styles.message}>{message}</Text>
          </ScrollView>

          {/* Buttons */}
          <View style={[styles.footer, !isMandatory && styles.footerRow]}>
            {!isMandatory && (
              <TouchableOpacity
                style={[styles.button, styles.cancelButton, !isMandatory && { flex: 1 }]}
                onPress={onCancel}
              >
                <Text fontWeight="bold" style={styles.cancelButtonText}>
                  Cancel
                </Text>
              </TouchableOpacity>
            )}
            <TouchableOpacity
              style={[styles.button, styles.updateButton, !isMandatory && { flex: 1 }]}
              onPress={onUpdate}
            >
              <Text fontWeight="bold" style={styles.updateButtonText}>
                Update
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
    maxHeight: '80%',
  },
  header: {
    backgroundColor: theme.colors.primary,
    paddingVertical: normalize(15),
    alignItems: 'center',
  },
  headerTitle: {
    color: '#fff',
    fontSize: normalize(20),
  },
  content: {
    padding: normalize(20),
    alignItems: 'center',
  },
  message: {
    fontSize: normalize(16),
    color: theme.colors.text.primary,
    textAlign: 'center',
    marginBottom: normalize(24),
    lineHeight: normalize(24),
  },
  linksRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: normalize(24),
  },
  linkText: {
    color: theme.colors.primary,
    fontSize: normalize(14),
  },
  linkSeparator: {
    width: 1,
    height: 14,
    backgroundColor: theme.colors.border,
    marginHorizontal: normalize(10),
  },
  logoContainer: {
    marginBottom: normalize(16),
  },
  logo: {
    width: normalize(150),
    height: normalize(80),
  },
  footer: {
    padding: normalize(20),
    paddingTop: 0,
    gap: normalize(12),
  },
  footerRow: {
    flexDirection: 'row',
    gap: normalize(12)
  },
  button: {
    height: normalize(48),
    borderRadius: normalize(24),
    justifyContent: 'center',
    alignItems: 'center',
  },
  updateButton: {
    backgroundColor: theme.colors.primary,
  },
  updateButtonText: {
    color: '#fff',
    fontSize: normalize(16),
  },
  cancelButton: {
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cancelButtonText: {
    color: theme.colors.text.secondary2,
    fontSize: normalize(16),
  },
});
