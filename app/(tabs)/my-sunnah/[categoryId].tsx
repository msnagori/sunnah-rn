import {
  Stack,
  useFocusEffect,
  useLocalSearchParams,
  useRouter,
} from "expo-router";
import React, { useCallback, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet } from "react-native";

import { View } from "@/components";
import { CustomHeader } from "@/components/CustomHeader";
import { EmptyState } from "@/components/EmptyState";
import { SunnahListItem } from "@/components/SunnahListItem";
import { DatabaseService, Reminder } from "@/services/DatabaseService";
import theme from "@/theme/theme";

export default function MySunnahCategoryScreen() {
  const { categoryId, categoryTitle } = useLocalSearchParams<{
    categoryId: string;
    categoryTitle: string;
  }>();
  const router = useRouter();
  const [reminders, setReminders] = useState<(Reminder & { pointData: any })[]>(
    [],
  );
  const [loading, setLoading] = useState(true);

  useFocusEffect(
    useCallback(() => {
      const load = async () => {
        setLoading(true);
        const data =
          await DatabaseService.getRemindersWithPointsByCategory(categoryId);
        setReminders(data);
        setLoading(false);
      };
      load();
    }, [categoryId]),
  );

  const handleEdit = (reminder: Reminder) => {
    router.push({
      pathname: "/reminder/update" as any,
      params: {
        reminderId: reminder.id,
        sunnahId: reminder.sunnahId,
        categoryId: reminder.categoryId,
        categoryTitle: reminder.categoryTitle,
        title: reminder.title,
        time: reminder.time,
        days: JSON.stringify(reminder.days),
      },
    });
  };

  const getBorderColor = (index: number) => {
    return index % 2 === 0 ? "#2E7D32" : "#C9A227";
  };

  const renderItem = ({
    item,
    index,
  }: {
    item: Reminder & { pointData: any };
    index: number;
  }) => {
    return (
      <SunnahListItem
        item={item.pointData}
        categoryTitle={categoryTitle}
        borderColor={getBorderColor(index)}
        onNotificationPress={() => handleEdit(item)}
        showShare={false}
        notificationIcon="edit"
      />
    );
  };

  if (loading && reminders.length === 0) {
    return (
      <View style={[styles.container, styles.centered]}>
        <CustomHeader title={categoryTitle || "My Sunnah"} />
        <View style={styles.centeredContent}>
          <ActivityIndicator size="large" color={theme.colors.primary} />
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      <CustomHeader title={categoryTitle || "My Sunnah"} />
      <FlatList
        data={reminders}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={renderItem}
        ListEmptyComponent={
          !loading && reminders.length < 1 ? (
            <EmptyState message="No reminders for this category yet." />
          ) : null
        }
      />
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
  },
  centeredContent: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  list: {
    paddingBottom: theme.spacing.xl,
    flexGrow: 1,
  },
});
