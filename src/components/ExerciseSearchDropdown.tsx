import React, { useState, useMemo } from "react";
import { View, TextInput, FlatList, Pressable, Text, Keyboard } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Exercise } from "../context/ExerciseContext";
import { commonStyles, componentStyles, theme } from "../styles";

interface ExerciseSearchDropdownProps {
  exercises: Exercise[];
  selectedExercises: Exercise[];
  onSelectExercise: (exercise: Exercise) => void;
}

export function ExerciseSearchDropdown({
  exercises,
  selectedExercises,
  onSelectExercise,
}: ExerciseSearchDropdownProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const existingIds = new Set(selectedExercises.map((item) => item.id));

  const filteredExercises = useMemo(() => {
    const baseList = exercises.filter((ex) => {
      const matchesSearch = ex.name
	.toLowerCase()
	.includes(searchQuery.toLowerCase().trim());
      const isNotAlreadyAdded = !existingIds.has(ex.id);
      return matchesSearch && isNotAlreadyAdded;
    });
    return [...baseList].sort((a, b) =>
      a.name.localeCompare(b.name, "fr", { sensitivity: "base" })
    );
  }, [exercises, selectedExercises, searchQuery]);

  return (
    <View style={componentStyles.dropdownWrapper}>
      <View style={commonStyles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.colors.textMuted} style={commonStyles.iconMarginRight} />
        <TextInput
          style={commonStyles.searchInput}
          placeholder="Rechercher un exercice..."
          placeholderTextColor={theme.colors.textMuted}
          value={searchQuery}
          onChangeText={setSearchQuery}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setTimeout(() => setIsFocused(false), 200)}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery("")}>
            <Ionicons name="close-circle" size={18} color={theme.colors.textMuted} />
          </Pressable>
        )}
      </View>

      {isFocused && (
        <View style={componentStyles.dropdownContainer}>
          <FlatList
            data={filteredExercises}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <Pressable
                style={componentStyles.dropdownItem}
                onPress={() => {
                  onSelectExercise(item);
                  setSearchQuery("");
                  setIsFocused(false);
                  Keyboard.dismiss();
                }}
              >
                <Text style={componentStyles.dropdownItemText}>{item.name}</Text>
                <Ionicons name="add-circle-outline" size={18} color={theme.colors.primary} />
              </Pressable>
            )}
            ListEmptyComponent={
              <Text style={componentStyles.dropdownEmptyText}>Aucun exercice trouvé</Text>
            }
          />
        </View>
      )}
    </View>
  );
}
