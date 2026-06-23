import theme from '@/theme/theme';
import { isiOS, normalize } from '@/utils';
import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  viewerContainer: {
    flex: 1,
    backgroundColor: '#fff',
    margin: theme.spacing.m,
    borderRadius: theme.borderRadius.l,
    overflow: 'hidden',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.22,
    shadowRadius: 2.22,
  },
  pdf: {
    flex: 1,
  },
  rightIcons: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  toolbar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    backgroundColor: '#fff',
    paddingHorizontal: theme.spacing.m,
    paddingVertical: theme.spacing.xs, // Slim toolbar
    borderBottomWidth: 1,
    borderBottomColor: '#E0E0E0',
  },
  toolbarIconBtn: {
    padding: theme.spacing.s,
    marginLeft: theme.spacing.s,
  },
  iconBtn: {
    padding: theme.spacing.xs,
    marginLeft: theme.spacing.xs,
  },
  centered: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  paginationBar: {
    // flexDirection: 'row',
    // alignItems: 'center',
    justifyContent: 'space-between',
    // paddingHorizontal: theme.spacing.xl,

    // paddingVertical: theme.spacing.s,
  },
  paginationBarBG: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: theme.spacing.m,
    height: normalize(50),
    // paddingVertical: theme.spacing.s,
  },
  paginationBtn: {
    padding: theme.spacing.s,
    flexDirection: 'row',
    alignItems: 'center',
  },
  pageText: {
    fontSize: 14,
    color: '#fff',
  },
  // Modal Styles
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
  },
  modalContent: {
    width: '80%',
    backgroundColor: '#fff',
    borderRadius: theme.borderRadius.l,
    padding: theme.spacing.l,
    alignItems: 'center',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: theme.colors.text.primary,
    marginBottom: theme.spacing.m,
  },
  pageInput: {
    width: '100%',
    height: isiOS ? normalize(38) : normalize(44),
    borderWidth: 1,
    borderColor: '#E0E0E0',
    borderRadius: theme.borderRadius.l,
    paddingHorizontal: theme.spacing.m,
    fontSize: normalize(18),
    lineHeight: isiOS ? normalize(22) : normalize(26),
    textAlign: 'center',
    marginBottom: theme.spacing.l,
    color: theme.colors.text.primary,
    includeFontPadding: false,
    textAlignVertical: 'center',
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: '100%',
    gap: theme.spacing.m,
  },
  modalBtn: {
    flex: 1,
    // paddingVertical: theme.spacing.m,
    borderRadius: theme.borderRadius.l,
    alignItems: 'center',
    justifyContent: 'center',
    // marginHorizontal: theme.spacing.xs,
    height: normalize(40)
  },
  modalBtnText: {
    fontSize: 16,
    fontWeight: '600',
  }
});
