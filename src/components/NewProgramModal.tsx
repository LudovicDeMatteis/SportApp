import React from "react";
import { Modal, View, Text, Pressable, TextInput, KeyboardAvoidingView, Platform } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { commonStyles, modalStyles, theme } from "../styles";

interface NewProgramModalProps {
  visible: boolean;
  onClose: () => void;
  onConfirm: () => void;
  programName: string;
  setProgramName: (name: string) => void;
  programNameExistsError?: boolean;
  programNameEmptyError?: boolean;
}

export function NewProgramModal({
  visible,
  onClose,
  onConfirm,
  programName,
  setProgramName,
  programNameExistsError,
  programNameEmptyError,
}: NewProgramModalProps) {
  return (
    <Modal
      visible={visible}
      transparent={true}
      animationType="fade"
      onRequestClose={onClose}
    >
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        style={modalStyles.dialogBackdrop}
      >
        <View style={modalStyles.dialogContainer}>
          <Text style={modalStyles.dialogTitle}>Nom du programme</Text>
          <TextInput
            style={commonStyles.input}
            placeholder="Epaules, Core, Souplesse, ..."
            placeholderTextColor={theme.colors.textMuted}
            value={programName}
            onChangeText={setProgramName}
          />
          {programNameEmptyError && (<Text style={commonStyles.errorText}>Champ requis</Text>)}
          {programNameExistsError && (<Text style={commonStyles.errorText}>Ce nom existe déjà</Text>)}
          <View style={modalStyles.dialogButtonsContainer}>
            <Pressable style={modalStyles.dialogButton} onPress={onClose}>
              <Ionicons name="close-outline" size={20} color={theme.colors.textWhite} />
              <Text style={modalStyles.dialogButtonText}>Annuler</Text>
            </Pressable>
            <Pressable
              style={modalStyles.dialogButton}
              onPress={onConfirm}
            >
              <Text style={modalStyles.dialogButtonText}>Suivant</Text>
              <Ionicons name="chevron-forward-outline" size={20} color={theme.colors.textWhite} />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
