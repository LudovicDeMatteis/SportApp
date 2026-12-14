import React, { useState, useMemo } from "react";
import { Text, View, FlatList, Pressable, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router"; 
import { commonStyles, componentStyles, theme } from "../../styles";
import { useExercises } from "../../context/ExerciseContext";
import { useCategories, Category } from "../../context/CategoriesContext";
import { AddStatus } from "../../types";
import { CategoryBubbles } from "../../components/CategoryBubbles";
import { AddExerciseModal } from "../../components/AddExerciseModal";

export default function BibliothequeScreen() {
  const { exercises, addExercise } = useExercises();
  const { categories, addCategory, deleteCategory } = useCategories();
  
  const [isAddingExercise, setIsAddingExercise] = useState<boolean>(false);
  const [newExerciseName, setNewExerciseName] = useState("");
  const [newExerciseNameError, setNewExerciseNameError] = useState<boolean>(false);
  const [newCategories, setNewCategories] = useState<Category[]>([]);
  const [newNotes, setNewNotes] = useState<string>("");

  // États pour le filtrage par catégories
  const [isFilterEnabled, setIsFilterEnabled] = useState<boolean>(false);
  const [selectedFilterCategories, setSelectedFilterCategories] = useState<Category[]>([]);

  const acceptNewExercise = async () => {
    const addStatus: AddStatus = await addExercise(newExerciseName, newCategories, newNotes);
    if (addStatus === "fieldEmpty") {
      setNewExerciseNameError(true);
      return;
    }
    if (addStatus === "idExists") {
      return;
    }
    setNewExerciseNameError(false);
    setNewExerciseName("");
    setNewCategories([]);
    setNewNotes("");
    setIsAddingExercise(false);
  };

  const declineNewExercise = () => {
    setNewExerciseNameError(false);
    setNewExerciseName("");
    setNewCategories([]);
    setNewNotes("");
    setIsAddingExercise(false);
  };

  const handleSelectCategory = (categoryToAdd: Category) => {
    setNewCategories([...newCategories, categoryToAdd]);
  };

  const handleRemoveNewCategory = (categoryToRemove: Category) => {
    setNewCategories(
      newCategories.filter((cat) => cat.id !== categoryToRemove.id)
    );
    const isUsedElsewhere = exercises.some((ex) => 
      ex.categories.some((cat) => cat.id === categoryToRemove.id)
    );
    if (!isUsedElsewhere) {
      deleteCategory(categoryToRemove.id);
    }
  };

  const handleCreateCategory = async (query: string) => {
    const newCat: Category = await addCategory(query);
    handleSelectCategory(newCat);
  };

  const toggleFilterCategory = (category: Category) => {
    setSelectedFilterCategories((prev) => {
      const exists = prev.some((c) => c.id === category.id);
      const updated = exists
        ? prev.filter((c) => c.id !== category.id)
        : [...prev, category];

      if (!exists && !isFilterEnabled) {
        setIsFilterEnabled(true);
      } else if (exists && updated.length === 0) {
        setIsFilterEnabled(false);
      }

      return updated;
    });
  };

  const filteredAndSortedExercises = useMemo(() => {
    const baseList =
      isFilterEnabled && selectedFilterCategories.length > 0
        ? exercises.filter((ex) => 
	    selectedFilterCategories.every((selected) =>
	      ex.categories.some((cat) => cat.id === selected.id)
	    )
          )
        : exercises;

    return [...baseList].sort((a, b) =>
      a.name.localeCompare(b.name, "fr", { sensitivity: "base" })
    );
  }, [exercises, isFilterEnabled, selectedFilterCategories]);

  const sortedCategories = useMemo(() => {
    return [...categories].sort((a, b) =>
      a.name.localeCompare(b.name, "fr", { sensitivity: "base"})
    );
  }, [categories]);

  return (
    <View style={commonStyles.container}>
      <View style={commonStyles.headerRowCompact}>
        <View>
          <Text style={commonStyles.headerTitle}>Mes exercices</Text>
          <Text style={commonStyles.subtitle}>
            {filteredAndSortedExercises.length} / {exercises.length} exercices affichés
          </Text>
        </View>
        <Pressable style={commonStyles.primaryButton} onPress={() => setIsAddingExercise(true)}>
          <Ionicons name="add-outline" size={24} color={theme.colors.textWhite} />
        </Pressable>
      </View>

      {categories.length > 0 && (
        <View style={componentStyles.filterSection}>
          <View style={componentStyles.filterHeaderRow}>
            <Pressable
              style={[
                componentStyles.categoryChip,
                isFilterEnabled && componentStyles.categoryChipSelected,
              ]}
              onPress={() => setIsFilterEnabled((prev) => !prev)}
            >
              <View style={commonStyles.row}>
                <Ionicons
                  name={isFilterEnabled ? "funnel" : "funnel-outline"}
                  size={15}
                  color={isFilterEnabled ? theme.colors.textWhite : theme.colors.primary}
                  style={commonStyles.iconMarginRight}
                />
                <Text
                  style={[
                    componentStyles.categoryChipText,
                    isFilterEnabled && componentStyles.categoryChipTextSelected,
                  ]}
                >
                  {isFilterEnabled ? "Filtre actif" : "Filtre désactivé"}
                </Text>
              </View>
            </Pressable>

            {selectedFilterCategories.length > 0 && (
              <Pressable
                onPress={() => {
                  setSelectedFilterCategories([]);
                  setIsFilterEnabled(false);
                }}
              >
                <Text style={componentStyles.clearText}>Réinitialiser</Text>
              </Pressable>
            )}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={componentStyles.chipsRow}
          >
            {sortedCategories.map((cat) => {
              const isSelected = selectedFilterCategories.some((c) => c.id === cat.id);
              return (
                <Pressable
                  key={cat.id}
                  onPress={() => toggleFilterCategory(cat)}
                  style={[
                    componentStyles.categoryChip,
                    isSelected && isFilterEnabled && componentStyles.categoryChipSelected,
                  ]}
                >
                  <Text
                    style={[
                      componentStyles.categoryChipText,
                      isSelected && isFilterEnabled && componentStyles.categoryChipTextSelected,
                    ]}
                  >
                    {cat.name}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>
        </View>
      )}

      <FlatList
        data={filteredAndSortedExercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable onPress={() => router.push(`/exercise/${item.id}`)}>
            <View style={commonStyles.card}>
              <View style={commonStyles.rowBetween}>
                <View style={commonStyles.iconMarginRight}>
                  <Text style={commonStyles.cardTitle} numberOfLines={1}>
                    {item.name}
                  </Text>
                </View>
                <View style={componentStyles.exercisesCategoriesContainer}>
                  <CategoryBubbles categories={item.categories} singleLine={true} />
                </View>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} style={commonStyles.iconMarginLeft} />
              </View>
            </View>
          </Pressable>
        )}
      />

      <AddExerciseModal
        title={"Ajouter un exercice"}
        visible={isAddingExercise}
        exerciseName={newExerciseName}
        setExerciseName={setNewExerciseName}
        nameError={newExerciseNameError}
        selectedCategories={newCategories}
        allCategories={categories}
        onSelectCategory={handleSelectCategory}
        onRemoveCategory={handleRemoveNewCategory}
        onCreateCategory={handleCreateCategory}
        notes={newNotes}
        setNotes={setNewNotes}
        onAccept={acceptNewExercise}
        onDecline={declineNewExercise}
      />
    </View>
  );
}
