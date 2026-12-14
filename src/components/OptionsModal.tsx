import React from "react";
import { Modal, View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { commonStyles, modalStyles, theme } from "../styles";

interface OptionsModalProps {
  visible: boolean;
  onClose: () => void;
  onEdit: () => void;
  onDelete: () => void;
}

export function OptionsModal({
  visible,
  onClose,
  onEdit,
  onDelete,
}: OptionsModalProps) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={modalStyles.optionBackdrop} onPress={onClose}>
        <View style={modalStyles.menuContainer}>
          <Pressable style={modalStyles.menuItem} onPress={onEdit}>
            <Ionicons name="create-outline" size={20} color={theme.colors.primary} />
            <Text style={modalStyles.menuText}>Modifier</Text>
          </Pressable>

          <View style={commonStyles.separator} />

          <Pressable style={modalStyles.menuItem} onPress={onDelete}>
            <Ionicons name="trash-outline" size={20} color={theme.colors.danger} />
            <Text style={modalStyles.deleteMenuText}>Supprimer</Text>
          </Pressable>
        </View>
      </Pressable>
    </Modal>
  );
}
