import React from "react";
import { View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Category } from "../context/CategoriesContext";
import { componentStyles, commonStyles, theme } from "../styles";

interface CategoryBubblesProps {
  categories: Category[];
  onRemove?: (category: Category) => void;
  singleLine?: boolean;
}

export function CategoryBubbles({ categories, onRemove, singleLine = false }: CategoryBubblesProps) {
  if (!categories || categories.length === 0) return null;

  return (
    <View
      style={[
        componentStyles.bubblesContainer,
        singleLine ? { flexWrap: "nowrap" } : { flexWrap: "wrap", justifyContent: "center", alignItems: "center" },
      ]}
    >
      {categories.map((item) => (
        <View
          key={item.id}
          style={[
            componentStyles.bubbleList,
            singleLine && { flexShrink: 1 },
          ]}
        >
          <View style={commonStyles.rowBetween}>
            <Text style={componentStyles.bubbleListItem} numberOfLines={1}>
              {item.name}
            </Text>
            {onRemove && (
              <Pressable onPress={() => onRemove(item)} style={commonStyles.iconMarginLeft}>
                <Ionicons name="close-outline" size={14} color={theme.colors.primary} />
              </Pressable>
            )}
          </View>
        </View>
      ))}
    </View>
  );
}
