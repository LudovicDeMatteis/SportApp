import { StyleSheet } from "react-native";
import { theme } from "./theme";

export const planningStyles = StyleSheet.create({
  // Calendar Week Header & Navigation Bar
  weekHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: theme.spacing.sm,
  },
  weekControlsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  arrowBtn: {
    padding: 6,
    borderRadius: 10,
    backgroundColor: theme.colors.bgMuted,
  },
  todayBtn: {
    backgroundColor: "#e3e8e5",
    paddingHorizontal: theme.spacing.sm,
    paddingVertical: 6,
    borderRadius: 10,
  },
  todayBtnText: {
    fontSize: theme.typography.fontSizes.sm,
    fontWeight: theme.typography.fontWeights.semiBold,
    color: theme.colors.primary,
  },

  // Week Days Bar
  weekBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  daysRow: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 4,
  },
  dayBox: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
    borderRadius: 10,
    backgroundColor: theme.colors.bgMuted,
    minHeight: 54,
  },
  dayBoxToday: {
    backgroundColor: theme.colors.primary,
  },
  dayLetter: {
    fontSize: theme.typography.fontSizes.md,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.primary,
    marginBottom: 4,
  },
  dayLetterToday: {
    color: theme.colors.textWhite,
  },
  dayNumber: {
    fontSize: theme.typography.fontSizes.base,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.primary,
  },
  dayNumberToday: {
    color: theme.colors.textWhite,
  },
  dotsRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 3,
    minHeight: 8,
  },
  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: theme.colors.primary,
  },
  dotToday: {
    backgroundColor: theme.colors.textWhite,
  },

  // Sections
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 8,
  },
  upcomingSection: {
    marginTop: 12,
  },
  upcomingCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    backgroundColor: theme.colors.bgCard,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e3e8e5",
    marginBottom: 10,
  },
  upcomingTextCol: {
    flex: 1,
  },
  actionsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  iconActionBtn: {
    padding: 8,
    borderRadius: 10,
    backgroundColor: theme.colors.bgMuted,
  },
  deleteActionBtn: {
    backgroundColor: "#fdecec",
  },

  // Agenda View Rows (Au programme section)
  agendaRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 10,
  },
  dateBadge: {
    width: 46,
    alignItems: "center",
  },
  dateBadgeDay: {
    fontSize: 11,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.textSecondary,
  },
  dateBadgeNum: {
    fontSize: 20,
    fontWeight: theme.typography.fontWeights.bold,
    color: theme.colors.textPrimary,
  },
  accentText: {
    color: theme.colors.accentGreen,
  },
  agendaCardBody: {
    flex: 1,
    backgroundColor: theme.colors.bgCard,
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e3e8e5",
  },
  accentAgendaCardBody: {
    borderColor: theme.colors.accentGreen,
    borderWidth: 2,
  },
  agendaTopLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  // Form Chips & Modal Controls (Frequency & Days Selection)
  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: theme.spacing.sm,
    marginBottom: theme.spacing.md,
  },
  chip: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.radii.xl,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.bgSecondary,
  },
  dayChip: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.border,
    backgroundColor: theme.colors.bgSecondary,
    justifyContent: "center",
    alignItems: "center",
  },
  chipActive: {
    backgroundColor: theme.colors.primary,
    borderColor: theme.colors.primary,
  },
  chipText: {
    fontSize: theme.typography.fontSizes.md,
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeights.medium,
  },
  chipTextActive: {
    color: theme.colors.textWhite,
    fontWeight: theme.typography.fontWeights.bold,
  },

  // Selected Item Bubbles
  selectedBubbleWrapper: {
    marginBottom: theme.spacing.md,
  },
  selectedBubble: {
    backgroundColor: theme.colors.bgMuted,
    borderRadius: theme.radii.lg,
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.md,
    borderWidth: 1,
    borderColor: theme.colors.border,
  },
  selectedBubbleText: {
    fontSize: theme.typography.fontSizes.base,
    color: theme.colors.textPrimary,
    fontWeight: theme.typography.fontWeights.medium,
  },
});
