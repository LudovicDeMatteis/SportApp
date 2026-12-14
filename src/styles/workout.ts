import { StyleSheet } from "react-native";
import { theme } from "./theme";

export const workoutStyles = StyleSheet.create({
  // Sound Control Button
  soundButton: {
    padding: theme.spacing.sm,
    borderRadius: theme.radii.pill,
    backgroundColor: theme.colors.bgMuted,
  },

  // State Card Indicators (Work vs Rest)
  cardInfo: {
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  cardInfoRest: {
    backgroundColor: theme.colors.successLight,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  cardInfoWork: {
    backgroundColor: theme.colors.dangerLight,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    alignItems: "center",
    marginBottom: theme.spacing.md,
  },
  cardInfoNext: {
    backgroundColor: theme.colors.bgCard,
    borderWidth: 1,
    borderColor: theme.colors.border,
    borderRadius: theme.radii.lg,
    padding: theme.spacing.lg,
    alignItems: "center",
    marginVertical: theme.spacing.md,
  },

  // Text Badges inside Workout Cards
  blocIndicator: {
    fontSize: theme.typography.fontSizes.md,
    fontWeight: theme.typography.fontWeights.semiBold,
    color: theme.colors.textSecondary,
    marginBottom: theme.spacing.xs,
  },
  exerciseNameRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: theme.spacing.xs,
  },
  exerciseName: {
    fontSize: theme.typography.fontSizes.header,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.textPrimary,
    marginBottom: theme.spacing.xs,
    textAlign: "center",
  },
  targetBadge: {
    backgroundColor: theme.colors.overlayLight,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.xs,
    borderRadius: theme.radii.pill,
    marginTop: theme.spacing.xs,
  },
  targetText: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeights.medium,
  },

  // Notes Toggle Button inside active exercise card
  notesToggleBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    backgroundColor: theme.colors.bgSecondary,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: 6,
    borderRadius: theme.radii.pill,
    marginTop: theme.spacing.sm,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  notesToggleText: {
    fontSize: theme.typography.fontSizes.sm,
    fontWeight: theme.typography.fontWeights.semiBold,
    color: theme.colors.primary,
  },

  // Execution Timer Ring & Display
  timerRingWrapper: {
    width: 170,
    height: 170,
    borderRadius: 85,
    borderWidth: 10,
    borderColor: theme.colors.border,
    justifyContent: "center",
    alignItems: "center",
    alignSelf: "center",
    marginVertical: theme.spacing.lg,
    backgroundColor: theme.colors.bgCard,
    ...theme.shadows.card,
  },
  timerRingWork: {
    borderColor: theme.colors.danger,
  },
  timerRingRest: {
    borderColor: theme.colors.success,
  },
  timerContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  timerText: {
    fontSize: 52,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.textPrimary,
  },
  timerSubtext: {
    fontSize: theme.typography.fontSizes.xs,
    fontWeight: theme.typography.fontWeights.semiBold,
    color: theme.colors.textMuted,
    textTransform: "uppercase",
    letterSpacing: 0.5,
    marginTop: -4,
  },

  // Execution Controls (Prev, Pause/Play, Next)
  controlsRow: {
    flexDirection: "row",
    justifyContent: "space-around",
    alignItems: "center",
    paddingHorizontal: theme.spacing.huge,
    marginTop: theme.spacing.md,
  },
  controlButton: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: theme.colors.bgMuted,
    justifyContent: "center",
    alignItems: "center",
  },
  playButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: theme.colors.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  // Launch Program Action Button
  programStartButton: {
    backgroundColor: theme.colors.primary,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: theme.spacing.md,
    marginBottom: 50,
    marginHorizontal: "15%",
    paddingVertical: theme.spacing.md,
    borderRadius: theme.radii.md,
  },
  programStartButtonText: {
    color: theme.colors.textWhite,
    fontSize: theme.typography.fontSizes.xl,
    marginLeft: theme.spacing.md,
    fontWeight: theme.typography.fontWeights.medium,
  },
});
