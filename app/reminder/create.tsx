import { Text, View } from '@/components';
import { DatabaseService } from '@/services/DatabaseService';
import { NotificationService } from '@/services/NotificationService';
import theme from '@/theme/theme';
import { isAndroid, normalize } from '@/utils';
import { truncateText } from '@/utils/utils';
import { Feather } from '@expo/vector-icons';
import DateTimePicker from '@react-native-community/datetimepicker';
import { LinearGradient } from 'expo-linear-gradient';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Platform, ScrollView, StyleSheet, Switch, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const DAYS_OF_WEEK = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday'
];

export default function CreateReminderScreen() {
  const router = useRouter();
  const { sunnahId, title: sunnahTitle, categoryId, categoryTitle, body } = useLocalSearchParams();
  const insets = useSafeAreaInsets();

  const [selectedDays, setSelectedDays] = useState<string[]>(DAYS_OF_WEEK);
  const [time, setTime] = useState(new Date());
  const [showTimePicker, setShowTimePicker] = useState(false);
  const [isRepeatExpanded, setIsRepeatExpanded] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Load existing reminder
  useEffect(() => {
    const loadExisting = async () => {
      if (sunnahId) {
        const existing = await DatabaseService.getReminderBySunnahId(sunnahId as string);
        if (existing) {
          setSelectedDays(existing.days || []);
          if (existing.time) {
            const [hr, min] = existing.time.split(':');
            const dt = new Date();
            dt.setHours(parseInt(hr, 10));
            dt.setMinutes(parseInt(min, 10));
            setTime(dt);
          }
        }
      }
    };
    loadExisting();
  }, [sunnahId]);

  const toggleDay = (day: string) => {
    if (selectedDays.includes(day)) {
      setSelectedDays(prev => prev.filter(d => d !== day));
    } else {
      setSelectedDays(prev => [...prev, day]);
    }
  };

  const handleTimeChange = (event: any, selectedTime?: Date) => {
    if (Platform.OS === 'android') setShowTimePicker(false);
    if (selectedTime) setTime(selectedTime);
  };

  const padZero = (num: number) => num.toString().padStart(2, '0');

  const getRepeatLabel = () => {
    if (selectedDays.length === 7) return 'Daily';
    if (selectedDays.length === 0) return 'None';
    const orderedSelected = DAYS_OF_WEEK.filter(day => selectedDays.includes(day));
    return orderedSelected.map(day => day.charAt(0).toUpperCase()).join(' ');
  };

  const handleAdd = async () => {
    if (selectedDays.length === 0) {
      Alert.alert('No Days Selected', 'Please select at least one day for the reminder.');
      return;
    }

    setIsSubmitting(true);
    const id = `rem_${sunnahId}_${Date.now()}`;
    const timeString = `${padZero(time.getHours())}:${padZero(time.getMinutes())}`;

    const trunkTitle = truncateText(sunnahTitle as string, 30);
    const trunkBody = truncateText(body as string, 110);

    // Create notifications natively
    const notificationIds = await NotificationService.scheduleReminder(
      id,
      selectedDays,
      timeString,
      `${trunkTitle ?? 'Sunnah Reminder'}`,
      `${trunkBody?.length > 0 ? trunkBody : 'Time to fulfill your Sunnah. May Allah reward you.'}`,
      sunnahId as string,
      categoryId as string
    );

    const reminder = {
      id,
      sunnahId: sunnahId as string,
      categoryId: categoryId as string || '',
      categoryTitle: categoryTitle as string || 'Sunnah',
      title: sunnahTitle as string || 'Sunnah Reminder',
      time: timeString,
      days: selectedDays,
      isActive: true,
      createdAt: Date.now(),
      notificationIds
    };

    // Replace if exists 
    const existing = await DatabaseService.getReminderBySunnahId(sunnahId as string);
    if (existing) {
      // Clean up old notifications
      if (existing.notificationIds) {
        await NotificationService.cancelNotifications(Object.values(existing.notificationIds));
      }
      reminder.id = existing.id;
    }

    await DatabaseService.addReminder(reminder);

    setIsSubmitting(false);

    Alert.alert('Reminder Added', 'A notification reminder has been created.', [
      { text: 'OK', onPress: () => router.back() }
    ]);
  };

  return (
    <View style={[styles.container, { /* paddingTop: insets.top */ }]}>
      {/* Dynamic Header */}
      <LinearGradient
        colors={['#006838', '#009444', '#006838']}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 0 }}
        style={[styles.gradientContainer, { paddingTop: isAndroid ? insets.top : 10 }]}
      >
        <View style={styles.header}>
          <TouchableOpacity onPress={() => router.back()} style={styles.headerBtn}>
            <Text fontWeight='semibold' style={styles.headerBtnTextLeft}>Cancel</Text>
          </TouchableOpacity>
          <Text fontWeight='bold' style={styles.headerTitle}>Create Reminder</Text>
          <TouchableOpacity onPress={handleAdd} style={styles.headerBtn} disabled={isSubmitting || selectedDays.length === 0}>
            <Text fontWeight='semibold' style={[styles.headerBtnTextRight, (isSubmitting || selectedDays.length === 0) && { opacity: 0.5 }]}>Add</Text>
          </TouchableOpacity>
        </View>
      </LinearGradient>
      <ScrollView contentContainerStyle={styles.scrollArea}>
        {/* Repeat Section */}
        <View style={styles.sectionBlock}>
          <TouchableOpacity
            style={styles.row}
            onPress={() => setIsRepeatExpanded(!isRepeatExpanded)}
            activeOpacity={0.7}
          >
            <Text style={styles.rowLabelText}>Repeat</Text>
            <View style={styles.rowRight}>
              <Text style={styles.rowValueText}>
                {getRepeatLabel()}
              </Text>
              <Feather
                name={isRepeatExpanded ? "chevron-up" : "chevron-down"}
                size={20}
                color={theme.colors.text.secondary}
              />
            </View>
          </TouchableOpacity>

          {isRepeatExpanded && (
            <>
              <View style={styles.divider} />
              {DAYS_OF_WEEK.map((day, index) => (
                <View key={day}>
                  <View style={styles.dayRow}>
                    <Text style={styles.dayText}>{day}</Text>
                    <Switch
                      value={selectedDays.includes(day)}
                      onValueChange={() => toggleDay(day)}
                      trackColor={{ false: '#e0e0e0', true: theme.colors.primary }}
                      thumbColor="#fff"
                    />
                  </View>
                  {index !== DAYS_OF_WEEK.length - 1 && <View style={styles.divider} />}
                </View>
              ))}
            </>
          )}
        </View>

        {/* Time Section */}
        <View style={styles.sectionBlock}>
          <TouchableOpacity
            style={styles.timeRow}
            onPress={() => setShowTimePicker(true)}
          >
            <Text style={styles.rowLabelText}>Time</Text>
            <View style={styles.timeValueBox}>
              <Text style={styles.timeValueText}>{padZero(time.getHours())}:{padZero(time.getMinutes())}</Text>
            </View>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Time Picker Modal for iOS/Android */}
      {showTimePicker && (
        Platform.OS === 'ios' ? (
          <View style={styles.iosPickerContainer}>
            <View style={styles.iosPickerHeader}>
              <TouchableOpacity onPress={() => setShowTimePicker(false)}>
                <Text fontWeight='semibold' style={[styles.headerBtnTextLeft, { color: '#006838' }]}>Cancel</Text>
              </TouchableOpacity>
              <View isFlex />
              <TouchableOpacity onPress={() => setShowTimePicker(false)}>
                <Text fontWeight='semibold' style={[styles.headerBtnTextRight, { color: '#006838' }]}>Done</Text>
              </TouchableOpacity>
            </View>
            <DateTimePicker
              value={time}
              mode="time"
              display="spinner"
              onChange={handleTimeChange}
              textColor="black"
              themeVariant="light"
            />
          </View>
        ) : (
          <DateTimePicker
            value={time}
            mode="time"
            display="default"
            onChange={handleTimeChange}
          />
        )
      )}

    </View>
  );
}

const styles = StyleSheet.create({
  gradientContainer: {
    width: '100%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 3,
  },
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7', // Standard iOS modal background
  },
  header: {
    height: 56,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5EA',
    // backgroundColor: '#fff',
  },
  headerBtn: {
    minWidth: 60,
  },
  headerTitle: {
    fontSize: normalize(20),
    color: '#fff',
  },
  headerBtnTextLeft: {
    fontSize: 17,
    color: '#fff',
  },
  headerBtnTextRight: {
    fontSize: 17,
    color: '#fff',
    textAlign: 'right',
  },
  scrollArea: {
    padding: 16,
    paddingBottom: 60,
  },
  sectionBlock: {
    backgroundColor: '#fff',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 24,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  rowRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  rowLabelText: {
    fontSize: 17,
    color: '#000',
  },
  rowValueText: {
    fontSize: 17,
    color: theme.colors.text.secondary,
  },
  divider: {
    height: StyleSheet.hairlineWidth,
    backgroundColor: '#E5E5EA',
    marginLeft: 16,
  },
  dayRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 12,
    paddingHorizontal: 16,
  },
  dayText: {
    fontSize: 17,
    color: '#000',
  },
  timeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 16,
  },
  timeValueBox: {
    backgroundColor: 'rgba(118, 118, 128, 0.12)',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  timeValueText: {
    fontSize: 17,
    color: '#000',
  },
  iosPickerContainer: {
    backgroundColor: '#fff',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    paddingBottom: 30, // Safe area
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
    alignItems: "center",
    justifyContent: "center"
  },
  iosPickerHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: '#E5E5EA',
  }
});
