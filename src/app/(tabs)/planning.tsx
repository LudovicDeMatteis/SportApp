import React, { useState, useMemo } from "react";
import { Text, View, FlatList, Pressable, StyleSheet, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Stack, router } from "expo-router";
import { styles } from "../../styles";
import { usePlanningEntries } from "../../context/PlanningContext.tsx";
import { usePrograms } from "../../context/ProgramContext.tsx";
import { AddPlanningEntryModal } from "../../components/AddPlanningEntryModal.tsx";
import { Program } from "../../db/storage.ts";

interface PlanningEntry {
  id: string;
  program_id: string;
  weekday: string;
  repeat: number;
  start_date: string;
  end_date?: string;
}

const WEEKDAY_LABELS: Record<string, string> = {
  mon: "Lundi",
  tue: "Mardi",
  wed: "Mercredi",
  thu: "Jeudi",
  fri: "Vendredi",
  sat: "Samedi",
  sun: "Dimanche",
};

const WEEK_DAYS = [
  { code: "mon", letter: "L", label: "Lundi" },
  { code: "tue", letter: "M", label: "Mardi" },
  { code: "wed", letter: "M", label: "Mercredi" },
  { code: "thu", letter: "J", label: "Jeudi" },
  { code: "fri", letter: "V", label: "Vendredi" },
  { code: "sat", letter: "S", label: "Samedi" },
  { code: "sun", letter: "D", label: "Dimanche" },
];

const WEEKDAY_CODES = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

const MONTHS_SHORT_FR = [
  "Jan",
  "Fév",
  "Mar",
  "Avr",
  "Mai",
  "Juin",
  "Juil",
  "Août",
  "Sep",
  "Oct",
  "Nov",
  "Déc",
];

const dateStrToReadable = (dateStr?: string): string => {
  if (!dateStr) return "";
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return dateStr;

  const monthIndex = Number(match[2]) - 1;
  const day = Number(match[3]);

  if (monthIndex < 0 || monthIndex > 11 || day < 1 || day > 31) {
    return dateStr;
  }

  return `${day} ${MONTHS_SHORT_FR[monthIndex]}`;
};

const pad2 = (n: number): string => String(n).padStart(2, "0");

const formatDateToString = (date: Date): string => {
  const y = date.getFullYear();
  const m = pad2(date.getMonth() + 1);
  const d = pad2(date.getDate());
  return `${y}-${m}-${d}`;
};

const parseDateLocal = (dateStr: string): Date | null => {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dateStr.trim());
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]) - 1;
  const day = Number(match[3]);
  const dt = new Date(year, month, day, 12, 0, 0);
  if (
    Number.isNaN(dt.getTime()) ||
    dt.getFullYear() !== year ||
    dt.getMonth() !== month ||
    dt.getDate() !== day
  ) {
    return null;
  }
  return dt;
};

const getTodayString = (): string => formatDateToString(new Date());

const getWeekdayCodeFromDate = (dateStr: string): string => {
  const parsed = parseDateLocal(dateStr);
  if (!parsed) return "mon";
  return WEEKDAY_CODES[parsed.getDay()];
};

const addDays = (date: Date, days: number): Date => {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
};

const getMondayOfWeek = (date: Date): Date => {
  const day = date.getDay(); // 0 = Sun, 1 = Mon ... 6 = Sat
  const diff = day === 0 ? -6 : 1 - day;
  return new Date(date.getFullYear(), date.getMonth(), date.getDate() + diff, 12, 0, 0);
};

const diffDaysLocal = (a: Date, b: Date): number => {
  const utcA = Date.UTC(a.getFullYear(), a.getMonth(), a.getDate());
  const utcB = Date.UTC(b.getFullYear(), b.getMonth(), b.getDate());
  return Math.round((utcA - utcB) / 86_400_000);
};

const doesEntryOccurOnDate = (entry: PlanningEntry, targetStr: string): boolean => {
  const targetDate = parseDateLocal(targetStr);
  const startDateObj = parseDateLocal(entry.start_date);
  if (!targetDate || !startDateObj) return false;

  const targetDayStr = formatDateToString(targetDate);
  const startDayStr = formatDateToString(startDateObj);

  if (entry.repeat === 0) {
    return targetDayStr === startDayStr;
  }

  if (targetDayStr < startDayStr) {
    return false;
  }

  if (entry.end_date && entry.end_date.trim() !== "") {
    const endDateObj = parseDateLocal(entry.end_date.trim());
    if (endDateObj && targetDayStr > formatDateToString(endDateObj)) {
      return false;
    }
  }

  const targetWeekday = WEEKDAY_CODES[targetDate.getDay()];
  if (targetWeekday !== entry.weekday) {
    return false;
  }

  if (entry.repeat === 1) {
    return true;
  }

  if (entry.repeat === 2) {
    const targetMonday = getMondayOfWeek(targetDate);
    const startMonday = getMondayOfWeek(startDateObj);
    const weeksDiff = Math.round(diffDaysLocal(targetMonday, startMonday) / 7);
    return weeksDiff >= 0 && weeksDiff % 2 === 0;
  }

  return false;
};

const isEntryUpcoming = (entry: PlanningEntry, todayStr: string): boolean => {
  const startDateObj = parseDateLocal(entry.start_date);
  const todayObj = parseDateLocal(todayStr);
  if (!startDateObj || !todayObj) return false;

  const startNorm = formatDateToString(startDateObj);
  const todayNorm = formatDateToString(todayObj);

  if (entry.repeat === 0) {
    return startNorm >= todayNorm;
  }

  if (entry.end_date && entry.end_date.trim() !== "") {
    const endDateObj = parseDateLocal(entry.end_date.trim());
    if (endDateObj && formatDateToString(endDateObj) < todayNorm) {
      return false;
    }
  }

  return true;
};

export default function PlanningScreen() {
  const planningContext = usePlanningEntries() as {
    planningEntries: PlanningEntry[];
    addEntry: (
      id: string,
      program_id: string,
      weekday: string,
      repeat: number,
      start_date: string,
      end_date: string,
    ) => Promise<void> | void;
    updateEntry: (entry: PlanningEntry) => Promise<void> | void;
    deleteEntry: (id: string) => Promise<void> | void;
  };
  const { planningEntries, addEntry, updateEntry, deleteEntry } = planningContext;
  const { programs } = usePrograms();

  const [weekOffset, setWeekOffset] = useState<number>(0);

  const [isAddingEntry, setIsAddingEntry] = useState<boolean>(false);
  const [editingEntry, setEditingEntry] = useState<PlanningEntry | null>(null);
  const [selectedNewEntryProgram, setSelectedNewEntryProgram] = useState<Program | null>(null);
  const [weekday, setWeekday] = useState<string>("mon");
  const [repeat, setRepeat] = useState<number>(1);
  const [startDate, setStartDate] = useState<string>(getTodayString());
  const [endDate, setEndDate] = useState<string>("");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const todayStr = getTodayString();

  const nextEntryNumber = useMemo(() => {
    let maxNum = 0;
    for (const entry of planningEntries ?? []) {
      const rawId = String(entry?.id ?? "");
      if (rawId.startsWith("plan-")) {
        const parsed = parseInt(rawId.slice("plan-".length), 10);
        if (!Number.isNaN(parsed) && parsed > maxNum) {
          maxNum = parsed;
        }
      }
    }
    return maxNum + 1;
  }, [planningEntries]);

  const weekDaysWithDots = useMemo(() => {
    const currentMonday = getMondayOfWeek(new Date());
    const displayedMonday = addDays(currentMonday, weekOffset * 7);

    return WEEK_DAYS.map((dayInfo, index) => {
      const dayDate = addDays(displayedMonday, index);
      const dayStr = formatDateToString(dayDate);
      const matchingEntries = (planningEntries ?? []).filter((entry) =>
        doesEntryOccurOnDate(entry, dayStr)
      );

      return {
        ...dayInfo,
        dateStr: dayStr,
        isToday: dayStr === todayStr,
        entries: matchingEntries,
      };
    });
  }, [planningEntries, weekOffset, todayStr]);

  const weekEntries = useMemo(() => {
    return weekDaysWithDots.flatMap((day) =>
      day.entries.map((entry) => ({
        key: `${day.dateStr}-${String(entry.id)}`,
        dateStr: day.dateStr,
        dayShort: day.label.slice(0, 3).toUpperCase(),
        dayNum: day.dateStr.slice(-2),
        isToday: day.isToday,
        entry,
      }))
    );
  }, [weekDaysWithDots]);

  const upcomingEntries = useMemo(() => {
    return (planningEntries ?? [])
      .filter((entry) => isEntryUpcoming(entry, todayStr))
      .sort((a, b) => a.start_date.localeCompare(b.start_date));
  }, [planningEntries, todayStr]);

  const weekStartStr = weekDaysWithDots[0]?.dateStr;
  const weekEndStr = weekDaysWithDots[6]?.dateStr;

  const handleAddPlanningEntry = () => {
    const today = getTodayString();
    setEditingEntry(null);
    setSelectedNewEntryProgram(null);
    setWeekday(getWeekdayCodeFromDate(today));
    setRepeat(1);
    setStartDate(today);
    setEndDate("");
    setErrorMessage("");
    setIsAddingEntry(true);
  };

  const handleEditPlanningEntry = (entry: PlanningEntry) => {
    const matchedProgram = programs.find((p) => p.id === entry.program_id) ?? null;
    setEditingEntry(entry);
    setSelectedNewEntryProgram(matchedProgram);
    setWeekday(entry.weekday || getWeekdayCodeFromDate(entry.start_date));
    setRepeat(entry.repeat);
    setStartDate(entry.start_date);
    setEndDate(entry.repeat === 0 ? "" : (entry.end_date ?? ""));
    setErrorMessage("");
    setIsAddingEntry(true);
  };

  const handleDeletePlanningEntry = async (entry: PlanningEntry) => {
    console.log("WOW");
    const programName =
      programs.find((p) => p.id === entry.program_id)?.name ?? "ce programme";
    await deleteEntry(String(entry.id));
  };

  const handleSelectNewEntryProgram = (program: Program | null) => {
    setSelectedNewEntryProgram(program);
    setErrorMessage("");
  };

  const handleNewEntryDecline = () => {
    setErrorMessage("");
    setEditingEntry(null);
    setIsAddingEntry(false);
  };

  const handleNewEntryAccept = async () => {
    if (!selectedNewEntryProgram) {
      setErrorMessage("Veuillez sélectionner un programme.");
      return;
    }

    const cleanedStartDate = startDate.trim();
    if (!cleanedStartDate || !parseDateLocal(cleanedStartDate)) {
      setErrorMessage("Veuillez renseigner une date de début valide (YYYY-MM-DD).");
      return;
    }

    const cleanedEndDate = endDate.trim();
    if (repeat !== 0 && cleanedEndDate && !parseDateLocal(cleanedEndDate)) {
      setErrorMessage("Veuillez renseigner une date de fin valide (YYYY-MM-DD).");
      return;
    }

    const resolvedWeekday =
      repeat === 0 ? getWeekdayCodeFromDate(cleanedStartDate) : weekday;
    const resolvedEndDate = repeat === 0 ? cleanedStartDate : cleanedEndDate;

    if (editingEntry) {
      const updated: PlanningEntry = {
        id: editingEntry.id,
        program_id: selectedNewEntryProgram.id,
        weekday: resolvedWeekday,
        repeat,
        start_date: cleanedStartDate,
        end_date: resolvedEndDate,
      };
      await updateEntry(updated);
    } else {
      await addEntry(
        `plan-${nextEntryNumber}`,
        selectedNewEntryProgram.id,
        resolvedWeekday,
        repeat,
        cleanedStartDate,
        resolvedEndDate,
      );
    }

    setErrorMessage("");
    setEditingEntry(null);
    setIsAddingEntry(false);
  };

  const renderTopAndWeekSection = () => (
    <>
      <Text style={styles.headerTitle}>Mon planning</Text>

      <View style={localStyles.weekHeaderRow}>
        <Text style={styles.inputTitle}>
          Du {dateStrToReadable(weekStartStr)} au {dateStrToReadable(weekEndStr)}
        </Text>
        <View style={localStyles.weekControlsRow}>
          <Pressable
            onPress={() => setWeekOffset((prev) => prev - 1)}
            style={localStyles.arrowBtn}
            hitSlop={8}
          >
            <Ionicons name="chevron-back" size={22} color="#1b3022" />
          </Pressable>
          {weekOffset !== 0 && (
            <Pressable
              onPress={() => setWeekOffset(0)}
              style={localStyles.todayBtn}
              hitSlop={6}
            >
              <Ionicons name="arrow-down-outline" size={16} color="#1b3022" />
            </Pressable>
          )}
          <Pressable
            onPress={() => setWeekOffset((prev) => prev + 1)}
            style={localStyles.arrowBtn}
            hitSlop={8}
          >
            <Ionicons name="chevron-forward" size={22} color="#1b3022" />
          </Pressable>
        </View>
      </View>

      <View style={localStyles.weekBarContainer}>
        <View style={localStyles.daysRow}>
          {weekDaysWithDots.map((day) => (
            <View
              key={`${day.dateStr}-${day.code}`}
              style={[
                localStyles.dayBox,
                day.isToday && localStyles.dayBoxToday,
              ]}
            >
              <Text
                style={[
                  localStyles.dayLetter,
                  day.isToday && localStyles.dayLetterToday,
                ]}
              >
                {day.letter}
              </Text>

              <View style={localStyles.dotsRow}>
                {day.entries.map((entry, idx) => (
                  <View
                    key={`${day.dateStr}-${String(entry.id)}-${idx}`}
                    style={[
                      localStyles.dot,
                      day.isToday && localStyles.dotToday,
                    ]}
                  />
                ))}
              </View>
            </View>
          ))}
        </View>
      </View>

      {/* Programmes de la semaine ciblée */}
      <View style={localStyles.sectionHeader}>
        <Text style={styles.inputTitle}>Au programme</Text>
        <Text style={styles.subtitle}>
          {weekOffset === 0 ? "Cette semaine" : `${weekStartStr} → ${weekEndStr}`}
        </Text>
      </View>

      {weekEntries.length === 0 && (
        <View style={[styles.card, { marginBottom: 14 }]}>
          <Text style={styles.subtitle}>Aucun programme prévu cette semaine.</Text>
        </View>
      )}
    </>
  );

  const renderUpcomingSection = () => (
    <View style={localStyles.upcomingSection}>
      <View style={localStyles.sectionHeader}>
        <Text style={styles.inputTitle}>Programmes planifiés à venir</Text>
        <Text style={styles.subtitle}>{upcomingEntries.length}</Text>
      </View>

      {upcomingEntries.length === 0 ? (
        <View style={styles.card}>
          <Text style={styles.subtitle}>Aucune planification à venir.</Text>
        </View>
      ) : (
        upcomingEntries.map((entry) => {
          const programName =
            programs.find((p) => p.id === entry.program_id)?.name ?? "Programme inconnu";
          const dayLabel = WEEKDAY_LABELS[entry.weekday] ?? entry.weekday;
          const scheduleLabel =
            entry.repeat === 0
              ? `Ponctuel · ${dateStrToReadable(entry.start_date)}`
              : entry.repeat === 1
                ? `Hebdomadaire (${dayLabel}) · dès le ${dateStrToReadable(entry.start_date)}`
                : `Toutes les 2 semaines (${dayLabel}) · dès le ${dateStrToReadable(entry.start_date)}`;

          return (
            <View key={String(entry.id)} style={localStyles.upcomingCard}>
              <View style={localStyles.upcomingTextCol}>
                <Text style={styles.cardTitle}>{programName}</Text>
                <Text style={styles.subtitle}>{scheduleLabel}</Text>
                {entry.repeat !== 0 && entry.end_date ? (
                  <Text style={styles.subtitle}>
                    Jusqu'au {dateStrToReadable(entry.end_date)}
                  </Text>
                ) : null}
              </View>

              <View style={localStyles.actionsRow}>
                <Pressable
                  onPress={() => handleEditPlanningEntry(entry)}
                  style={localStyles.iconActionBtn}
                  hitSlop={6}
                >
                  <Ionicons name="pencil-outline" size={18} color="#1b3022" />
                </Pressable>

                <Pressable
                  onPress={() => handleDeletePlanningEntry(entry)}
                  style={[localStyles.iconActionBtn, localStyles.deleteActionBtn]}
                  hitSlop={6}
                >
                  <Ionicons name="trash-outline" size={18} color="#b93829" />
                </Pressable>
              </View>
            </View>
          );
        })
      )}
    </View>
  );

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      <FlatList
        data={weekEntries}
        keyExtractor={(item) => item.key}
        ListHeaderComponent={renderTopAndWeekSection}
        ListFooterComponent={renderUpcomingSection}
        contentContainerStyle={{ paddingBottom: 18 }}
        renderItem={({ item, index }) => {
          const programName =
            programs.find((p) => p.id === item.entry.program_id)?.name ?? "Programme inconnu";
          const isSameDayAsPrevious =
            index > 0 && weekEntries[index - 1].dateStr === item.dateStr;

          return (
            <Pressable
              onPress={() => router.push(`/program/${item.entry.program_id}/details`)}
              style={localStyles.agendaRow}
            >
              <View style={localStyles.dateBadge}>
                {!isSameDayAsPrevious && (
                  <>
                    <Text
                      style={[
                        localStyles.dateBadgeDay,
                        item.isToday && localStyles.accentText,
                      ]}
                    >
                      {item.dayShort}.
                    </Text>
                    <Text
                      style={[
                        localStyles.dateBadgeNum,
                        item.isToday && localStyles.accentText,
                      ]}
                    >
                      {item.dayNum}
                    </Text>
                  </>
                )}
              </View>

              <View
                style={[
                  localStyles.agendaCardBody,
                  item.isToday && localStyles.accentAgendaCardBody,
                ]}
              >
                <View style={localStyles.agendaTopLine}>
                  <Text style={styles.cardTitle}>{programName}</Text>
                  <Ionicons name="chevron-forward" size={18} color="#6c7a72" />
                </View>
              </View>
            </Pressable>
          );
        }}
      />

      <Pressable style={styles.newEntryButton} onPress={handleAddPlanningEntry}>
        <Ionicons name="add-circle-outline" size={24} color="#ffffff" />
        <Text style={styles.newEntryButtonText}>Planifier un programme</Text>
      </Pressable>

      <AddPlanningEntryModal
        isAddingEntry={isAddingEntry}
        programs={programs}
        selectedProgram={selectedNewEntryProgram}
        onSelectProgram={handleSelectNewEntryProgram}
        weekday={weekday}
        onChangeWeekday={setWeekday}
        repeat={repeat}
        onChangeRepeat={setRepeat}
        startDate={startDate}
        onChangeStartDate={(val) => {
          setStartDate(val);
          setErrorMessage("");
        }}
        endDate={endDate}
        onChangeEndDate={setEndDate}
        errorMessage={errorMessage}
        onAccept={handleNewEntryAccept}
        onDecline={handleNewEntryDecline}
      />
    </View>
  );
}

const localStyles = StyleSheet.create({
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: 10,
    marginBottom: 8,
  },
  weekHeaderRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  weekControlsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  todayBtn: {
    backgroundColor: "#e3e8e5",
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: 10,
  },
  weekBarContainer: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 14,
  },
  arrowBtn: {
    padding: 6,
    borderRadius: 10,
    backgroundColor: "#f0f2f1",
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
    backgroundColor: "#f0f2f1",
    minHeight: 54,
  },
  dayBoxToday: {
    backgroundColor: "#1b3022",
  },
  dayLetter: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1b3022",
    marginBottom: 4,
  },
  dayLetterToday: {
    color: "#ffffff",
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
    backgroundColor: "#1b3022",
  },
  dotToday: {
    backgroundColor: "#ffffff",
  },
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
    fontWeight: "700",
    color: "#6c7a72",
  },
  dateBadgeNum: {
    fontSize: 20,
    fontWeight: "700",
    color: "#1b3022",
  },
  accentText: {
    color: "#1b5e38",
  },
  agendaCardBody: {
    flex: 1,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: "#e3e8e5",
  },
  accentAgendaCardBody: {
    borderColor: "#1b5e38",
    borderWidth: 2,
  },
  agendaTopLine: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  upcomingSection: {
    marginTop: 12,
  },
  upcomingCard: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    backgroundColor: "#ffffff",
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
    backgroundColor: "#f0f2f1",
  },
  deleteActionBtn: {
    backgroundColor: "#fdecec",
  },
});
