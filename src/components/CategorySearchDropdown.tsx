import React, { useState, useMemo } from "react";
import { View, TextInput, FlatList, Pressable, Text } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Category } from "../context/CategoriesContext";
import { commonStyles, componentStyles, theme } from "../styles";

interface CategorySearchDropdownProps {
  categories: Category[];
  selectedCategories: Category[];
  onSelectCategory: (category: Category) => void;
  onCreateCategory: (query: string) => void;
}

export function CategorySearchDropdown({
  categories,
  selectedCategories,
  onSelectCategory,
  onCreateCategory,
}: CategorySearchDropdownProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const existingIds = new Set(selectedCategories.map((item) => item.id));

  const filteredCategories = useMemo(() => {
    const baseList = categories.filter((cat) => {
      const matchesSearch = cat.name
	.toLowerCase()
	.includes(searchQuery.toLowerCase().trim());
      const isNotAlreadyAdded = !existingIds.has(cat.id);
      return matchesSearch && isNotAlreadyAdded;
    });
    return [...baseList].sort((a, b) =>
      a.name.localeCompare(b.name, "fr", { sensitivity: "base" })
    );
  }, [categories, existingIds, selectedCategories, searchQuery]);

  return (
    <View style={componentStyles.dropdownWrapper}>
      <View style={commonStyles.searchContainer}>
        <Ionicons name="search" size={20} color={theme.colors.textMuted} style={commonStyles.iconMarginRight} />
        <TextInput
          style={commonStyles.searchInput}
          placeholder="Rechercher une catégorie..."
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
            data={filteredCategories}
            keyExtractor={(item) => item.id}
            keyboardShouldPersistTaps="handled"
            renderItem={({ item }) => (
              <Pressable
                style={componentStyles.dropdownItem}
                onPress={() => {
                  onSelectCategory(item);
                  setSearchQuery("");
                }}
              >
                <Text style={componentStyles.dropdownItemText}>{item.name}</Text>
                <Ionicons name="add-circle-outline" size={18} color={theme.colors.primary} />
              </Pressable>
            )}
            ListEmptyComponent={
              searchQuery.trim().length > 0 ? (
                <Pressable
                  style={componentStyles.dropdownItem}
                  onPress={() => {
                    onCreateCategory(searchQuery);
                    setSearchQuery("");
                  }}
                >
                  <Text style={componentStyles.dropdownItemTextSuccess}>
                    Créer "{searchQuery}"
                  </Text>
                  <Ionicons name="add-circle" size={18} color={theme.colors.success} />
                </Pressable>
              ) : (
                <Text style={componentStyles.dropdownEmptyText}>Aucune catégorie trouvée</Text>
              )
            }
          />
        </View>
      )}
    </View>
  );
}
