import React from "react";
import { Modal, View, Text, TextInput, Pressable, KeyboardAvoidingView, ScrollView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Category } from "../context/CategoriesContext";
import { CategoryBubbles } from "./CategoryBubbles";
import { CategorySearchDropdown } from "./CategorySearchDropdown";
import { commonStyles, modalStyles, theme } from "../styles";

interface AddExerciseModalProps {
  title: string;
  visible: boolean;
  exerciseName: string;
  setExerciseName: (name: string) => void;
  nameError: boolean;
  selectedCategories: Category[];
  allCategories: Category[];
  onSelectCategory: (category: Category) => void;
  onRemoveCategory: (category: Category) => void;
  onCreateCategory: (query: string) => void;
  notes: string;
  setNotes: (notes: string) => void;
  onAccept: () => void;
  onDecline: () => void;
}

export function AddExerciseModal({
  title,
  visible,
  exerciseName,
  setExerciseName,
  nameError,
  selectedCategories,
  allCategories,
  onSelectCategory,
  onRemoveCategory,
  onCreateCategory,
  notes,
  setNotes,
  onAccept,
  onDecline,
}: AddExerciseModalProps) {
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
            <View style={commonStyles.headerRow}>
              <Pressable onPress={onDecline}>
                <Ionicons name="close-circle-outline" size={35} color={theme.colors.primary} />
              </Pressable>
              <Text style={commonStyles.headerTitle}>{title}</Text>
              <Pressable onPress={onAccept}>
                <Ionicons name="checkmark-circle-outline" size={35} color={theme.colors.primary} />
              </Pressable>
            </View>

            <Text style={commonStyles.inputTitle}>Nom de l'exercice*</Text>
            <TextInput
              style={commonStyles.input}
              placeholder="Squat, Pompe diamant, ..."
              placeholderTextColor={theme.colors.textMuted}
              value={exerciseName}
              onChangeText={setExerciseName}
            />
            {nameError && <Text style={commonStyles.errorText}>Champ requis</Text>}

            <Text style={commonStyles.inputTitle}>Categories</Text>
            <CategoryBubbles categories={selectedCategories} onRemove={onRemoveCategory} />
            <CategorySearchDropdown
              categories={allCategories}
              selectedCategories={selectedCategories}
              onSelectCategory={onSelectCategory}
              onCreateCategory={onCreateCategory}
            />

            <Text style={commonStyles.inputTitle}>Notes</Text>
            <TextInput
              style={commonStyles.notesInput}
              placeholder="Description de l'exercice, indications supplementaires..."
              placeholderTextColor={theme.colors.textMuted}
              value={notes}
              onChangeText={setNotes}
              multiline={true}
              numberOfLines={4}
              textAlignVertical="top"
            />
          </ScrollView>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
