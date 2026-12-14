import { StyleSheet } from "react-native";
import { theme } from "./theme";

export const modalStyles = StyleSheet.create({
  // Standard Modal Overlay & Base Content
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: theme.colors.overlay,
  },
  content: {
    backgroundColor: theme.colors.bgPrimary,
    maxHeight: "90%",
    padding: theme.spacing.xl,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
  },
  contentFlex: {
    flex: 1,
    width: "100%",
  },
  contentScroll: {
    flexGrow: 1,
    paddingBottom: 60,
  },
  fixedContent: {
    backgroundColor: theme.colors.bgPrimary,
    maxHeight: "90%",
    padding: theme.spacing.xl,
    borderTopLeftRadius: theme.radii.xl,
    borderTopRightRadius: theme.radii.xl,
  },
  headerRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.xl,
  },

  // Options Menu Modal
  optionBackdrop: {
    flex: 1,
    backgroundColor: theme.colors.overlayLight,
  },
  menuContainer: {
    position: "absolute",
    top: 80,
    right: 20,
    backgroundColor: theme.colors.bgSecondary,
    borderRadius: theme.radii.lg,
    width: 160,
    ...theme.shadows.card,
    paddingVertical: 6,
  },
  menuItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
  },
  menuText: {
    marginLeft: theme.spacing.md,
    fontSize: theme.typography.fontSizes.lg,
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeights.medium,
  },
  deleteMenuText: {
    marginLeft: theme.spacing.md,
    fontSize: theme.typography.fontSizes.lg,
    color: theme.colors.danger,
    fontWeight: theme.typography.fontWeights.medium,
  },
  separator: {
    height: 1,
    backgroundColor: theme.colors.borderLight,
    width: "100%",
  },

  // Centered Dialog Backdrop (Delete, New Program, Congrats)
  dialogBackdrop: {
    flex: 1,
    backgroundColor: theme.colors.overlayLight,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  dialogContainer: {
    backgroundColor: theme.colors.bgSecondary,
    borderRadius: theme.radii.lg,
    ...theme.shadows.card,
    paddingVertical: theme.spacing.xs,
    alignItems: "center",
  },
  dialogTitle: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.lg,
    fontSize: theme.typography.fontSizes.xl,
    fontWeight: theme.typography.fontWeights.medium,
    color: theme.colors.textPrimary,
  },
  dialogButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: theme.spacing.md,
    marginBottom: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
  },
  dialogButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.primary,
    borderRadius: theme.radii.lg,
  },
  dialogButtonDanger: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.md,
    backgroundColor: theme.colors.danger,
    borderRadius: theme.radii.lg,
  },
  dialogButtonText: {
    marginLeft: theme.spacing.xs,
    fontSize: theme.typography.fontSizes.lg,
    color: theme.colors.textWhite,
    fontWeight: theme.typography.fontWeights.extraBold,
  },
});
