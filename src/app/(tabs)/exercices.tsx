import React, { useState, useMemo } from "react";
import { Text, View, FlatList, Pressable, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router"; 
import { styles } from "../../styles";
import { useExercises } from "../../context/ExerciseContext";
import { useCategories, Category } from "../../context/CategoriesContext.tsx";
import { AddStatus } from "../../types.tsx";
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
    console.log(newNotes);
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

      // Active automatiquement le filtre si on sélectionne une catégorie,
      // ou le désactive si plus aucune catégorie n'est sélectionnée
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
            ex.categories.some((cat) =>
              selectedFilterCategories.some((selected) => selected.id === cat.id)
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
    <View style={styles.container}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <View>
          <Text style={styles.headerTitle}>Mes exercices</Text>
          <Text style={styles.subtitle}>
            {filteredAndSortedExercises.length} / {exercises.length} exercices affichés
          </Text>
        </View>
        <Pressable style={styles.primaryButton} onPress={() => setIsAddingExercise(true)}>
          <Ionicons name="add-outline" size={24} color={"#ffffff"} />
        </Pressable>
      </View>

      {categories.length > 0 && (
        <View style={filterStyles.filterSection}>
          <View style={filterStyles.filterHeaderRow}>
            <Pressable
              style={[
                filterStyles.toggleButton,
                isFilterEnabled ? filterStyles.toggleButtonActive : filterStyles.toggleButtonInactive,
              ]}
              onPress={() => setIsFilterEnabled((prev) => !prev)}
            >
              <Ionicons
                name={isFilterEnabled ? "funnel" : "funnel-outline"}
                size={15}
                color={isFilterEnabled ? "#ffffff" : "#1b3022"}
              />
              <Text
                style={[
                  filterStyles.toggleButtonText,
                  isFilterEnabled ? filterStyles.toggleButtonTextActive : filterStyles.toggleButtonTextInactive,
                ]}
              >
                {isFilterEnabled ? "Filtre actif" : "Filtre désactivé"}
              </Text>
            </Pressable>

            {selectedFilterCategories.length > 0 && (
              <Pressable
                onPress={() => {
                  setSelectedFilterCategories([]);
                  setIsFilterEnabled(false);
                }}
              >
                <Text style={filterStyles.clearText}>Réinitialiser</Text>
              </Pressable>
            )}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={filterStyles.chipsRow}
          >
            {sortedCategories.map((cat) => {
              const isSelected = selectedFilterCategories.some((c) => c.id === cat.id);
              return (
                <Pressable
                  key={cat.id}
                  onPress={() => toggleFilterCategory(cat)}
                  style={[
                    filterStyles.chip,
                    isSelected && isFilterEnabled && filterStyles.chipSelectedActive,
                    isSelected && !isFilterEnabled && filterStyles.chipSelectedPaused,
                  ]}
                >
                  <Text
                    style={[
                      filterStyles.chipText,
                      isSelected && isFilterEnabled && filterStyles.chipTextActive,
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
            <View style={styles.card}>
              <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
                <View style={{ flexShrink: 1, marginRight: 8 }}>
                  <Text style={styles.cardTitle} numberOfLines={1}>
                    {item.name}
                  </Text>
                </View>
                <View style={[styles.exercisesCategoriesContainer]}>
                  <CategoryBubbles categories={item.categories} singleLine={true} />
                </View>
                <Ionicons name="chevron-forward" size={20} color="#8c9a92" style={{ marginLeft: 4 }} />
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

const filterStyles = StyleSheet.create({
  filterSection: {
    marginBottom: 14,
  },
  filterHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 8,
  },
  toggleButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 16,
  },
  toggleButtonActive: {
    backgroundColor: "#1b3022",
  },
  toggleButtonInactive: {
    backgroundColor: "#e6ebe8",
  },
  toggleButtonText: {
    fontSize: 12,
    fontWeight: "600",
  },
  toggleButtonTextActive: {
    color: "#ffffff",
  },
  toggleButtonTextInactive: {
    color: "#1b3022",
  },
  clearText: {
    fontSize: 12,
    color: "#8c9a92",
    fontWeight: "600",
  },
  chipsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 2,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    backgroundColor: "#f0f2f1",
  },
  chipSelectedActive: {
    backgroundColor: "#1b3022",
  },
  chipSelectedPaused: {
    backgroundColor: "#cbd5cf",
  },
  chipText: {
    fontSize: 13,
    color: "#1b3022",
    fontWeight: "500",
  },
  chipTextActive: {
    color: "#ffffff",
    fontWeight: "600",
  },
});
