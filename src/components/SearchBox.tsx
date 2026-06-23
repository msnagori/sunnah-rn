import { IcnCrossGray } from '@/assets/icons';
import theme from '@/theme/theme';
import { Feather } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, TextInput, TouchableOpacity, View } from 'react-native';


interface SearchBoxProps {
  placeholder: string;
  value?: string;
  onChangeText?: (text: string) => void;
  variant?: 'gold' | 'light';
}

export function SearchBox({ placeholder, value, onChangeText, variant = 'gold' }: SearchBoxProps) {
  const isLight = variant === 'light';

  return (
    <View style={[styles.container, isLight && styles.containerLight]}>
      <Feather name="search" size={20} color={isLight ? theme.colors.text.secondary : theme.colors.surface} style={styles.icon} />
      <TextInput
        style={[styles.input, isLight && styles.inputLight]}
        placeholder={placeholder}
        placeholderTextColor={isLight ? theme.colors.text.secondary : theme.colors.text.white60}
        value={value}
        onChangeText={onChangeText}
      />
      <TouchableOpacity hitSlop={20} onPress={() => onChangeText?.('')}>

        <IcnCrossGray />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#D6AE5D', // Gold/brown from design
    flexDirection: 'row',
    alignItems: 'center',
    // borderRadius: theme.borderRadius.xxxl,
    paddingHorizontal: theme.spacing.m,
    height: 52,
    // marginBottom: theme.spacing.l,
  },
  containerLight: {
    backgroundColor: '#F2F3F5',
  },
  icon: {
    marginRight: theme.spacing.s,
  },
  input: {
    flex: 1,
    color: theme.colors.surface,
    fontSize: 16,
  },
  inputLight: {
    color: theme.colors.text.primary,
  },
});
