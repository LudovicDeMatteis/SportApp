import React from "react";
import { Modal, View, Text, Pressable } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { modalStyles, theme } from "../styles";

interface DeleteConfirmModalProps {
  title?: string;
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
}

export function DeleteConfirmModal({
  title = "Supprimer l'exercice ?",
  visible,
  onClose,
  onConfirm,
}: DeleteConfirmModalProps) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <Pressable style={modalStyles.dialogBackdrop} onPress={onClose}>
        <View style={modalStyles.dialogContainer}>
          <Text style={modalStyles.dialogTitle}>{title}</Text>
          <View style={modalStyles.dialogButtonsContainer}>
            <Pressable style={modalStyles.dialogButton} onPress={onClose}>
              <Ionicons name="close-outline" size={20} color={theme.colors.textWhite} />
              <Text style={modalStyles.dialogButtonText}>Annuler</Text>
            </Pressable>
            <Pressable
              style={modalStyles.dialogButtonDanger}
              onPress={onConfirm}
            >
              <Ionicons name="trash-outline" size={20} color={theme.colors.textWhite} />
              <Text style={modalStyles.dialogButtonText}>Supprimer</Text>
            </Pressable>
          </View>
        </View>
      </Pressable>
    </Modal>
  );
}
