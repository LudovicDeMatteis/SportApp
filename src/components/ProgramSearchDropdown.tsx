import React, { useState, useMemo } from "react";
import { View, TextInput, FlatList, Pressable, Text, Keyboard } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Program } from "../context/ProgramContext";
import { commonStyles, componentStyles, theme } from "../styles";

interface ProgramSearchDropdownProps {
  programs: Program[];
  selectedPrograms: Program[];
  onSelectProgram: (program: Program) => void;
}

export function ProgramSearchDropdown({
  programs,
  selectedPrograms = [],
  onSelectProgram,
}: ProgramSearchDropdownProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const existingIds = new Set(selectedPrograms.map((item) => item.id));

  const filteredPrograms = useMemo(() => {
    const baseList = programs.filter((ex) => {
      const matchesSearch = ex.name
        .toLowerCase()
        .includes(searchQuery.toLowerCase().trim());
      const isNotAlreadyAdded = !existingIds.has(ex.id);
      return matchesSearch && isNotAlreadyAdded;
    });
    return [...baseList].sort((a, b) =>
      a.name.localeCompare(b.name, "fr", { sensitivity: "base" })
    );
  }, [programs, selectedPrograms, searchQuery]);

  return (
    <View style={componentStyles.dropdownWrapper}>
      <View style={commonStyles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.colors.textMuted} style={commonStyles.iconMarginRight} />
        <TextInput
          style={commonStyles.searchInput}
          placeholder="Rechercher un programme..."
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
            data={filteredPrograms}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <Pressable
                style={componentStyles.dropdownItem}
                onPress={() => {
                  onSelectProgram(item);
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
              <Text style={componentStyles.dropdownEmptyText}>Aucun programme trouvé</Text>
            }
          />
        </View>
      )}
    </View>
  );
}
