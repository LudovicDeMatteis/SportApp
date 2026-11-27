import React from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  ScrollView,
  TextInput,
  StyleSheet,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { styles } from "../styles";
import { ProgramSearchDropdown } from "./ProgramSearchDropdown";
import { Program } from "../db/storage.ts";

interface AddPlanningEntryModalProps {
  isAddingEntry: boolean;
  programs: Program[];
  selectedProgram: Program | null;
  onSelectProgram: (program: Program | null) => void;
  weekday: string;
  onChangeWeekday: (weekday: string) => void;
  repeat: number;
  onChangeRepeat: (repeat: number) => void;
  startDate: string;
  onChangeStartDate: (date: string) => void;
  endDate: string;
  onChangeEndDate: (date: string) => void;
  errorMessage?: string;
  onAccept: () => void;
  onDecline: () => void;
}

const WEEKDAYS = [
  { value: "mon", label: "Lun" },
  { value: "tue", label: "Mar" },
  { value: "wed", label: "Mer" },
  { value: "thu", label: "Jeu" },
  { value: "fri", label: "Ven" },
  { value: "sat", label: "Sam" },
  { value: "sun", label: "Dim" },
];

const REPEAT_OPTIONS = [
  { value: 0, label: "Ponctuel" },
  { value: 1, label: "Hebdomadaire" },
  { value: 2, label: "Toutes les 2 semaines" },
];

export function AddPlanningEntryModal({
  isAddingEntry,
  programs,
  selectedProgram,
  onSelectProgram,
  weekday,
  onChangeWeekday,
  repeat,
  onChangeRepeat,
  startDate,
  onChangeStartDate,
  endDate,
  onChangeEndDate,
  errorMessage,
  onAccept,
  onDecline,
}: AddPlanningEntryModalProps) {
  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={isAddingEntry}
      onRequestClose={onDecline}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <ScrollView
            contentContainerStyle={{ flexGrow: 1, paddingBottom: 40 }}
            keyboardShouldPersistTaps="handled"
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                alignItems: "center",
                marginBottom: 20,
              }}
            >
              <Pressable onPress={onDecline}>
                <Ionicons name="close-circle-outline" size={35} color={"#1b3022"} />
              </Pressable>
              <Text style={styles.headerTitle}>Planification</Text>
              <Pressable onPress={onAccept}>
                <Ionicons name="checkmark-circle-outline" size={35} color={"#1b3022"} />
              </Pressable>
            </View>

            {errorMessage ? (
              <Text style={localStyles.errorText}>{errorMessage}</Text>
            ) : null}

            {/* Programme */}
            <Text style={styles.inputTitle}>Programme*</Text>
            {selectedProgram ? (
              <View style={localStyles.selectedBubbleWrapper}>
                <View style={localStyles.selectedBubble}>
                  <Text style={localStyles.selectedBubbleText}>
                    {selectedProgram.name}
                  </Text>
                  <Pressable
                    onPress={() => onSelectProgram(null)}
                    hitSlop={8}
                  >
                    <Ionicons name="close-circle" size={20} color="#ffffff" />
                  </Pressable>
                </View>
              </View>
            ) : (
              <ProgramSearchDropdown
                programs={programs}
                selectedPrograms={[]}
                onSelectProgram={onSelectProgram}
              />
            )}

            {/* Récurrence */}
            <Text style={styles.inputTitle}>Fréquence</Text>
            <View style={localStyles.rowWrap}>
              {REPEAT_OPTIONS.map((option) => {
                const active = repeat === option.value;
                return (
                  <Pressable
                    key={option.value}
                    onPress={() => onChangeRepeat(option.value)}
                    style={[
                      localStyles.chip,
                      active && localStyles.chipActive,
                    ]}
                  >
                    <Text
                      style={[
                        localStyles.chipText,
                        active && localStyles.chipTextActive,
                      ]}
                    >
                      {option.label}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            {/* Jour de la semaine (utile pour repeat === 1 ou 2) */}
            {repeat !== 0 && (
              <>
                <Text style={styles.inputTitle}>Jour de la semaine</Text>
                <View style={localStyles.rowWrap}>
                  {WEEKDAYS.map((day) => {
                    const active = weekday === day.value;
                    return (
                      <Pressable
                        key={day.value}
                        onPress={() => onChangeWeekday(day.value)}
                        style={[
                          localStyles.dayChip,
                          active && localStyles.chipActive,
                        ]}
                      >
                        <Text
                          style={[
                            localStyles.chipText,
                            active && localStyles.chipTextActive,
                          ]}
                        >
                          {day.label}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              </>
            )}

            {/* Date de début / Date de session */}
            <Text style={styles.inputTitle}>
              {repeat === 0 ? "Date (YYYY-MM-DD)*" : "Date de début (YYYY-MM-DD)*"}
            </Text>
            <TextInput
              style={styles.input}
              placeholder="2026-11-26"
              placeholderTextColor="#8c9a92"
              value={startDate}
              onChangeText={onChangeStartDate}
              autoCapitalize="none"
            />

            {/* Date de fin (optionnelle pour les récurrences) */}
            {repeat !== 0 && (
              <>
                <Text style={styles.inputTitle}>Date de fin (YYYY-MM-DD)</Text>
                <TextInput
                  style={styles.input}
                  placeholder="Optionnel — ex. 2026-12-31"
                  placeholderTextColor="#8c9a92"
                  value={endDate}
                  onChangeText={onChangeEndDate}
                  autoCapitalize="none"
                />
              </>
            )}
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

const localStyles = StyleSheet.create({
  rowWrap: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
    marginBottom: 14,
  },
  selectedBubbleWrapper: {
    alignItems: "center",
    marginTop: 6,
    marginBottom: 14,
  },
  selectedBubble: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#1b3022",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 20,
  },
  selectedBubbleText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#ffffff",
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 16,
    backgroundColor: "#f0f2f1",
  },
  dayChip: {
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: 12,
    backgroundColor: "#f0f2f1",
  },
  chipActive: {
    backgroundColor: "#1b3022",
  },
  chipText: {
    fontSize: 13,
    fontWeight: "500",
    color: "#1b3022",
  },
  chipTextActive: {
    color: "#ffffff",
    fontWeight: "600",
  },
  errorText: {
    color: "#d9534f",
    fontSize: 13,
    fontWeight: "600",
    marginBottom: 10,
  },
});
