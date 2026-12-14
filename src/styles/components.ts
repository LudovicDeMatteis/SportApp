import { StyleSheet } from "react-native";
import { theme } from "./theme";

export const componentStyles = StyleSheet.create({
  // Search & Auto-complete Dropdowns
  dropdownWrapper: {
    position: "relative",
    zIndex: 10,
    marginBottom: theme.spacing.md,
  },
  dropdownContainer: {
    position: "absolute",
    top: 40,
    left: 0,
    right: 0,
    backgroundColor: theme.colors.bgSecondary,
    borderRadius: theme.radii.lg,
    maxHeight: 200,
    borderWidth: 1,
    borderColor: theme.colors.borderLight,
    ...theme.shadows.dropdown,
    zIndex: 100,
    paddingVertical: theme.spacing.xs,
  },
  dropdownItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: theme.colors.borderSubtle,
  },
  dropdownItemText: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeights.medium,
  },
  dropdownItemTextSuccess: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.success,
    fontWeight: theme.typography.fontWeights.medium,
  },
  dropdownEmptyText: {
    textAlign: "center",
    color: theme.colors.textMuted,
    padding: theme.spacing.lg,
    fontSize: theme.typography.fontSizes.md,
  },

  // Category Bubbles
  bubblesContainer: {
    flexDirection: "row",
    gap: theme.spacing.sm,
  },
  exercisesCategoriesContainer: {
    flexDirection: "row",
    flex: 1,
    justifyContent: "flex-start",
    alignItems: "center",
  },
  bubbleList: {
    backgroundColor: theme.colors.bgSecondary,
    borderRadius: theme.radii.xl,
    paddingVertical: theme.spacing.xs,
    paddingHorizontal: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
    justifyContent: "center",
    alignItems: "center",
  },
  bubbleListItem: {
    fontSize: theme.typography.fontSizes.xs,
    color: theme.colors.textPrimary,
    textAlign: "center",
  },

  // Program Bloc Cards (Edit / Details Views)
  PrgBlocCard: {
    flex: 1,
    borderColor: theme.colors.textSecondary,
    borderWidth: 1,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.xs,
    backgroundColor: theme.colors.bgPrimary,
  },
  PrgDetailsBlocTitle: {
    fontSize: theme.typography.fontSizes.xxl,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.textPrimary,
  },
  blocCard: {
    flexDirection: "row",
    alignItems: "flex-start",
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
  },
  blocCardActionsLeft: {
    flexDirection: "row",
    alignItems: "center",
    marginRight: theme.spacing.md,
    paddingTop: 2,
  },
  blocCardTitle: {
    fontWeight: theme.typography.fontWeights.bold,
    fontSize: theme.typography.fontSizes.md,
    marginBottom: 6,
    marginRight: 6,
    color: theme.colors.textPrimary,
  },
  blocCardExerciseItemRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.xs,
  },
  blocCardExerciseName: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.textDark,
    flex: 1,
  },
  blocCardExerciseDetails: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.textLight,
    marginLeft: theme.spacing.sm,
  },
  blocCardBreakTimeText: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.textSecondary,
    fontStyle: "italic",
    marginLeft: theme.spacing.lg,
    marginTop: 2,
  },

  // Add Bloc Modal Inputs & Exercise Rows
  rowContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.md,
    width: "100%",
  },
  textInputWrapper: {
    width: 80,
  },
  exerciseRowCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: theme.spacing.sm,
    paddingHorizontal: theme.spacing.md,
    marginBottom: theme.spacing.sm,
  },
  smallInput: {
    backgroundColor: theme.colors.bgInput,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.sm,
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    fontSize: theme.typography.fontSizes.md,
    width: 45,
    textAlign: "center",
    color: theme.colors.textPrimary,
  },
  toggleBadge: {
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.sm,
    backgroundColor: theme.colors.bgMuted,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  toggleText: {
    fontSize: theme.typography.fontSizes.sm,
    fontWeight: theme.typography.fontWeights.semiBold,
    color: theme.colors.textPrimary,
  },
  addBlocModalButtonCenter: {
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
  },
  addBlocModalButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.lg,
    width: 200,
    marginBottom: theme.spacing.md,
  },

  // Exercices Screen Category Filter Section
  filterSection: {
    marginBottom: theme.spacing.md,
  },
  filterHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.xs,
  },
  filterTitle: {
    fontSize: theme.typography.fontSizes.md,
    fontWeight: theme.typography.fontWeights.semiBold,
    color: theme.colors.textSecondary,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  clearText: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.primary,
    fontWeight: theme.typography.fontWeights.medium,
  },
  chipsRow: {
    flexDirection: "row",
    gap: theme.spacing.sm,
    paddingVertical: theme.spacing.xs,
  },
  categoryChip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 6,
    borderRadius: theme.radii.xl,
    backgroundColor: theme.colors.bgSecondary,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  categoryChipSelected: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  categoryChipText: {
    fontSize: theme.typography.fontSizes.sm,
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeights.medium,
  },
  categoryChipTextSelected: {
    color: theme.colors.textWhite,
    fontWeight: theme.typography.fontWeights.bold,
  },
});
