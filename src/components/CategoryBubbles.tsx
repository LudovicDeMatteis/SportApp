import React from "react";
import { View, Text, Pressable, StyleSheet, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Category } from "../../context/CategoriesContext.tsx";
import { styles } from "../styles.ts";

interface CategoryBubblesProps {
  categories: Category[]; // adapte selon ton type exact
  onRemove?: (category: Category) => void;
  singleLine?: boolean;
}

export function CategoryBubbles({ categories, onRemove, singleLine = false }: CategoryBubblesProps) {
  if (categories.length === 0) return null;

  return (
    <View
      style={[
        styles.bubblesContainer,
        singleLine && {
          flexWrap: "nowrap",
        },
        !singleLine && {
          flexWrap: "wrap",
	  alignItems: "center",
	  justifyContent: "center",
        },
      ]}
    >
      {categories.map((item) => (
        <View
          key={item.id}
          style={[
            styles.bubbleList,
            singleLine && { flexShrink: 1 },
          ]}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <Text style={styles.bubbleListItem} numberOfLines={1}>
              {item.name}
            </Text>
            {onRemove && (
              <Pressable onPress={() => onRemove(item)} style={{ marginLeft: 4 }}>
                <Ionicons name="close-outline" size={14} color="#1b3022" />
              </Pressable>
            )}
          </View>
        </View>
      ))}
    </View>
  );
}
