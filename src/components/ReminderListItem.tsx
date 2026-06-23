import React from 'react';
import { View, Text, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { Feather } from '@expo/vector-icons';
import theme from '@/theme/theme';
import { Reminder } from '@/services/DatabaseService';

interface ReminderListItemProps {
  reminder: Reminder;
  onToggle: (id: string, isActive: boolean) => void;
  onDelete: (id: string) => void;
}

const DAYS_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const ReminderListItem = ({ reminder, onToggle, onDelete }: ReminderListItemProps) => {
  
  // Create a quick summary of active days
  const activeDaysString = reminder.days.length === 7 
    ? 'Every day' 
    : reminder.days.map(d => d.substring(0, 3)).join(', ');

  return (
    <View style={[styles.card, !reminder.isActive && styles.cardInactive]}>
      <View style={styles.content}>
        <Text style={[styles.title, !reminder.isActive && styles.textInactive]} numberOfLines={1}>
          {reminder.title}
        </Text>
        <Text style={[styles.time, !reminder.isActive && styles.textInactive]}>
          {reminder.time}
        </Text>
        <Text style={[styles.days, !reminder.isActive && styles.textInactive]} numberOfLines={1}>
          {activeDaysString}
        </Text>
      </View>
      
      <View style={styles.actions}>
        <Switch
          value={reminder.isActive}
          onValueChange={(val) => onToggle(reminder.id, val)}
          trackColor={{ false: '#e0e0e0', true: theme.colors.primary }}
          thumbColor="#fff"
        />
        <TouchableOpacity 
          style={styles.deleteBtn}
          onPress={() => onDelete(reminder.id)}
          hitSlop={10}
        >
          <Feather name="trash-2" size={20} color={theme.colors.error} />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
    borderWidth: 1,
    borderColor: '#E5E5EA',
  },
  cardInactive: {
    opacity: 0.7,
    backgroundColor: '#F9F9F9',
  },
  content: {
    flex: 1,
    marginRight: 16,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: theme.colors.text.primary,
    marginBottom: 4,
  },
  time: {
    fontSize: 22,
    fontWeight: 'bold',
    color: theme.colors.primary,
    marginBottom: 4,
  },
  days: {
    fontSize: 13,
    color: theme.colors.text.secondary,
  },
  textInactive: {
    color: theme.colors.text.secondary,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  deleteBtn: {
    padding: 4,
  }
});
