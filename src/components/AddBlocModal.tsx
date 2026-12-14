import React from "react";
import { Modal, View, Text, Pressable, TextInput, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Exercise, BlocItem } from "../db/storage";
import { commonStyles, modalStyles, componentStyles, theme } from "../styles";
import { ExerciseSearchDropdown } from "./ExerciseSearchDropdown";

interface AddBlocModalProps {
  title: string;
  visible: boolean;
  blocItems: BlocItem[];
  setBlocItems: (data: BlocItem[]) => void;
  allExercises: Exercise[];
  onSelectExercise: (exercise: Exercise) => void;
  onRemoveExercise: (instanceId: string) => void;
  onUpdateField: (instanceId: string, field: "reps" | "breakTime" | "type" | "duration", value: string) => void;
  nbRep: string;
  setNbRep: (nbRep: string) => void;
  repBreakTime: string;
  setRepBreakTime: (repBreakTime: string) => void;
  blocBreakTime: string;
  setBlocBreakTime: (blocBreakTime: string) => void;
  onAccept: () => void;
  onDecline: () => void;
}

export function AddBlocModal({
  title,
  visible,
  blocItems = [],
  setBlocItems,
  allExercises,
  onSelectExercise,
  onRemoveExercise,
  onUpdateField,
  nbRep,
  setNbRep,
  repBreakTime,
  setRepBreakTime,
  blocBreakTime,
  setBlocBreakTime,
  onAccept,
  onDecline,
}: AddBlocModalProps) {

  const handleMoveUp = (index: number) => {
    if (index === 0) return;
    const updatedItems = [...blocItems];
    const [movedItem] = updatedItems.splice(index, 1);
    updatedItems.splice(index - 1, 0, movedItem);
    setBlocItems(updatedItems);
  };

  const handleMoveDown = (index: number) => {
    if (!blocItems || index === blocItems.length - 1) return;
    const updatedItems = [...blocItems];
    const [movedItem] = updatedItems.splice(index, 1);
    updatedItems.splice(index + 1, 0, movedItem);
    setBlocItems(updatedItems);
  };

  return (
    <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={onDecline}>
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
            {/* Header */}
            <View style={commonStyles.headerRow}>
              <Pressable onPress={onDecline}>
                <Ionicons name="close-circle-outline" size={35} color={theme.colors.primary} />
              </Pressable>
              <Text style={commonStyles.headerTitle}>{title}</Text>
              <Pressable onPress={onAccept}>
                <Ionicons name="checkmark-circle-outline" size={35} color={theme.colors.primary} />
              </Pressable>
            </View>

            {/* Inputs principaux (Reps, pauses, etc.) */}
            <View style={componentStyles.rowContainer}>
              <Text style={commonStyles.inputTitle}>Nombre de repetitions: </Text>
              <View style={componentStyles.textInputWrapper}>
                <TextInput style={commonStyles.input} keyboardType="numeric" value={nbRep} onChangeText={setNbRep} />
              </View>
            </View>

            <View style={componentStyles.rowContainer}>
              <Text style={commonStyles.inputTitle}>Pause entre repetitions (s): </Text>
              <View style={componentStyles.textInputWrapper}>
                <TextInput style={commonStyles.input} keyboardType="numeric" value={repBreakTime} onChangeText={setRepBreakTime} />
              </View>
            </View>

            <View style={componentStyles.rowContainer}>
              <Text style={commonStyles.inputTitle}>Pause apres le bloc (s): </Text>
              <View style={componentStyles.textInputWrapper}>
                <TextInput style={commonStyles.input} keyboardType="numeric" value={blocBreakTime} onChangeText={setBlocBreakTime} />
              </View>
            </View>

            <Text style={commonStyles.inputTitle}>Exercices : </Text>
            <ExerciseSearchDropdown
              exercises={allExercises}
              selectedExercises={[]}
              onSelectExercise={onSelectExercise}
            />

            <View>
              {blocItems.map((item, index) => {
                const isSeconds = item.type === "seconds";

                return (
                  <View key={item.instanceId} style={[commonStyles.card, componentStyles.exerciseRowCard]}>
                    <View style={commonStyles.center}>
                      <Pressable onPress={() => handleMoveUp(index)} disabled={index === 0}>
                        <Ionicons name="chevron-up" size={16} color={index === 0 ? theme.colors.border : theme.colors.primary} />
                      </Pressable>
                      <Pressable onPress={() => handleMoveDown(index)} disabled={index === blocItems.length - 1}>
                        <Ionicons name="chevron-down" size={16} color={index === blocItems.length - 1 ? theme.colors.border : theme.colors.primary} />
                      </Pressable>
                    </View>

                    <View style={commonStyles.flex1}>
                      <Text style={commonStyles.cardTitle} numberOfLines={1}>{item.exercise.name}</Text>
                    </View>

                    <TextInput
                      style={componentStyles.smallInput}
                      keyboardType="numeric"
                      placeholder={isSeconds ? "Sec" : "Reps"}
                      placeholderTextColor={theme.colors.textMuted}
                      value={String(item.reps ?? "")}
                      onChangeText={(val) => {
                        onUpdateField(item.instanceId, "reps", val);
                      }}
                    />
                    
                    <Pressable 
                      style={componentStyles.toggleBadge}
                      onPress={() => {
                        const newType = isSeconds ? "reps" : "seconds";
                        onUpdateField(item.instanceId, "type", newType);
                      }}
                    >
                      <Text style={componentStyles.toggleText}>
                        {isSeconds ? " s" : " reps"}
                      </Text>
                    </Pressable>

                    <TextInput
                      style={componentStyles.smallInput}
                      keyboardType="numeric"
                      placeholder="Pause"
                      placeholderTextColor={theme.colors.textMuted}
                      value={String(item.breakTime ?? "")}
                      onChangeText={(val) => onUpdateField(item.instanceId, "breakTime", val)}
                    />

                    <Pressable onPress={() => onRemoveExercise(item.instanceId)}>
                      <Ionicons name="trash-outline" size={20} color={theme.colors.danger} />
                    </Pressable>
                  </View>
                );
              })}
            </View>

          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
