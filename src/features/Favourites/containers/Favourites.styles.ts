import theme from "@/theme/theme";
import { normalize } from "@/utils";
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({container: {
    flex: 1,
    backgroundColor: theme.colors.surface,
  },
  segmentedControl: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F3F5',
    height:normalize(50)
  },
  tabButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: theme.colors.surface,
  },
  tabButtonActive: {
    backgroundColor: theme.colors.secondary, // Now #D9AD56
    borderColor: theme.colors.secondary,
  },
  tabText: {
    ...theme.typography.body,
    color: '#99A1AF',
    fontSize: normalize(16),
    lineHeight:normalize(24)
  },
  tabTextActive: {
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    // paddingHorizontal: theme.spacing.m,
    // paddingTop: theme.spacing.m,
  },})