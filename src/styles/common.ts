import { StyleSheet } from "react-native";
import { theme } from "./theme";

export const commonStyles = StyleSheet.create({
  // Layout Containers & Layout Helpers
  container: {
    flex: 1,
    backgroundColor: theme.colors.bgPrimary,
    paddingHorizontal: theme.spacing.xl,
    paddingTop: 50,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.xl,
  },
  headerRowCompact: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.lg,
  },
  flex1: {
    flex: 1,
  },
  center: {
    justifyContent: "center",
    alignItems: "center",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
  },
  rowBetween: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  rowCenter: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
  },

  // Headers & Titles
  headerTitle: {
    fontSize: theme.typography.fontSizes.header,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.textPrimary,
  },
  headerTitleCentered: {
    fontSize: theme.typography.fontSizes.header,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.textPrimary,
    flex: 1,
    marginHorizontal: theme.spacing.md,
    textAlign: "center",
  },
  subtitle: {
    fontSize: theme.typography.fontSizes.md,
    color: theme.colors.textSecondary,
  },

  // Cards
  card: {
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radii.xl,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  cardTitle: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.textPrimary,
  },

  // Notes
  notesCard: {
    backgroundColor: theme.colors.bgCard,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    borderWidth: 1,
    borderColor: theme.colors.border,
    marginBottom: theme.spacing.lg,
  },
  notesTitle: {
    fontSize: theme.typography.fontSizes.md,
    fontWeight: theme.typography.fontWeights.semiBold,
    color: theme.colors.textMuted,
    marginBottom: theme.spacing.sm,
    textTransform: "uppercase",
    letterSpacing: 0.5,
  },
  notesText: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.textPrimary,
    lineHeight: 22,
  },

  // Buttons
  primaryButton: {
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  primaryButtonText: {
    color: theme.colors.textWhite,
    fontWeight: theme.typography.fontWeights.semiBold,
    fontSize: theme.typography.fontSizes.base,
  },
  dangerButton: {
    backgroundColor: theme.colors.danger,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.md,
    alignItems: "center",
    justifyContent: "center",
  },
  dangerButtonText: {
    color: theme.colors.textWhite,
    fontWeight: theme.typography.fontWeights.semiBold,
    fontSize: theme.typography.fontSizes.base,
  },
  optionsButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.lg,
    width: "100%",
    marginBottom: theme.spacing.md,
  },
  newEntryButton: {
    backgroundColor: theme.colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: theme.spacing.md,
    marginBottom: 50,
    marginHorizontal: "10%",
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radii.md,
  },
  newEntryButtonText: {
    color: theme.colors.textWhite,
    fontSize: theme.typography.fontSizes.xl,
    marginLeft: theme.spacing.md,
    fontWeight: theme.typography.fontWeights.medium,
  },

  // Inputs
  inputTitle: {
    fontSize: theme.typography.fontSizes.lg,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
  },
  input: {
    backgroundColor: theme.colors.bgInput,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.lg,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    fontSize: theme.typography.fontSizes.base,
    marginBottom: theme.spacing.md,
    color: theme.colors.textPrimary,
  },
  notesInput: {
    backgroundColor: theme.colors.bgMuted,
    borderRadius: theme.radii.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    fontSize: theme.typography.fontSizes.lg,
    color: theme.colors.textPrimary,
    height: 100,
    textAlignVertical: "top",
  },
  errorText: {
    color: theme.colors.danger,
    fontSize: theme.typography.fontSizes.md,
    marginBottom: theme.spacing.sm,
    fontWeight: theme.typography.fontWeights.medium,
  },

  // Search
  searchContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: theme.colors.bgMuted,
    borderRadius: theme.radii.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    marginBottom: theme.spacing.lg,
  },
  searchInput: {
    flex: 1,
    fontSize: theme.typography.fontSizes.lg,
    color: theme.colors.textPrimary,
  },
  searchIcon: {
    marginRight: theme.spacing.sm,
  },

  // Utility
  separator: {
    height: 1,
    backgroundColor: theme.colors.borderLight,
    width: "100%",
  },
  iconMarginRight: {
    marginRight: theme.spacing.sm,
  },
  iconMarginLeft: {
    marginLeft: theme.spacing.xs,
  },
});
