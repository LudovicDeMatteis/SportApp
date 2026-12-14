import React from "react";
import {
  Modal,
  View,
  Text,
  Pressable,
  ScrollView,
  TextInput,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { commonStyles, modalStyles, planningStyles, theme } from "../styles";
import { ProgramSearchDropdown } from "./ProgramSearchDropdown";
import { Program } from "../db/storage";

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
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={modalStyles.overlay}
      >
        <View style={modalStyles.content}>
          <ScrollView
            contentContainerStyle={modalStyles.contentScroll}
            keyboardShouldPersistTaps="handled"
            showsVerticalScrollIndicator={false}
          >
            <View style={commonStyles.headerRow}>
              <Pressable onPress={onDecline}>
                <Ionicons name="close-circle-outline" size={35} color={theme.colors.primary} />
              </Pressable>
              <Text style={commonStyles.headerTitle}>Planification</Text>
              <Pressable onPress={onAccept}>
                <Ionicons name="checkmark-circle-outline" size={35} color={theme.colors.primary} />
              </Pressable>
            </View>

            {errorMessage ? (
              <Text style={commonStyles.errorText}>{errorMessage}</Text>
            ) : null}

            {/* Programme */}
            <Text style={commonStyles.inputTitle}>Programme*</Text>
            {selectedProgram ? (
              <View style={planningStyles.selectedBubbleWrapper}>
                <View style={planningStyles.selectedBubble}>
                  <Text style={planningStyles.selectedBubbleText}>
                    {selectedProgram.name}
                  </Text>
                  <Pressable
                    onPress={() => onSelectProgram(null)}
                    hitSlop={8}
                  >
                    <Ionicons name="close-circle" size={20} color={theme.colors.textWhite} />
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
            <Text style={commonStyles.inputTitle}>Fréquence</Text>
            <View style={planningStyles.rowWrap}>
              {REPEAT_OPTIONS.map((option) => {
                const active = repeat === option.value;
                return (
                  <Pressable
                    key={option.value}
                    onPress={() => onChangeRepeat(option.value)}
                    style={[
                      planningStyles.chip,
                      active && planningStyles.chipActive,
                    ]}
                  >
                    <Text
                      style={[
                        planningStyles.chipText,
                        active && planningStyles.chipTextActive,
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
                <Text style={commonStyles.inputTitle}>Jour de la semaine</Text>
                <View style={planningStyles.rowWrap}>
                  {WEEKDAYS.map((day) => {
                    const active = weekday === day.value;
                    return (
                      <Pressable
                        key={day.value}
                        onPress={() => onChangeWeekday(day.value)}
                        style={[
                          planningStyles.dayChip,
                          active && planningStyles.chipActive,
                        ]}
                      >
                        <Text
                          style={[
                            planningStyles.chipText,
                            active && planningStyles.chipTextActive,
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
            <Text style={commonStyles.inputTitle}>
              {repeat === 0 ? "Date (YYYY-MM-DD)*" : "Date de début (YYYY-MM-DD)*"}
            </Text>
            <TextInput
              style={commonStyles.input}
              placeholder="2026-11-26"
              placeholderTextColor={theme.colors.textMuted}
              value={startDate}
              onChangeText={onChangeStartDate}
              autoCapitalize="none"
            />

            {/* Date de fin (optionnelle pour les récurrences) */}
            {repeat !== 0 && (
              <>
                <Text style={commonStyles.inputTitle}>Date de fin (YYYY-MM-DD)</Text>
                <TextInput
                  style={commonStyles.input}
                  placeholder="Optionnel — ex. 2026-12-31"
                  placeholderTextColor={theme.colors.textMuted}
                  value={endDate}
                  onChangeText={onChangeEndDate}
                  autoCapitalize="none"
                />
              </>
            )}
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
