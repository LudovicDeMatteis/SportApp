import { StyleSheet } from "react-native";
import { commonStyles } from "./styles/common";
import { modalStyles } from "./styles/modals";
import { planningStyles } from "./styles/planning";
import { workoutStyles } from "./styles/workout";
import { componentStyles } from "./styles/components";

export * from "./styles/index";

export const styles = StyleSheet.create({
  ...commonStyles,
  ...modalStyles,
  ...planningStyles,
  ...workoutStyles,
  ...componentStyles,
  // Alias keys for legacy compatibility
  modalOverlay: modalStyles.overlay,
  modalContent: modalStyles.content,
  optionModalBackdrop: modalStyles.optionBackdrop,
  deleteModalBackdrop: modalStyles.dialogBackdrop,
  deleteModalContainer: modalStyles.dialogContainer,
  deleteModalTitle: modalStyles.dialogTitle,
  deleteModalButtonsContainer: modalStyles.dialogButtonsContainer,
  deleteModalButton: modalStyles.dialogButton,
  deleteModalButtonText: modalStyles.dialogButtonText,
  newProgramModalOverlay: modalStyles.dialogBackdrop,
  newProgramModalContainer: modalStyles.dialogContainer,
  newProgramModalTitle: modalStyles.dialogTitle,
  newProgramModalButtonsContainer: modalStyles.dialogButtonsContainer,
  newProgramModalButton: modalStyles.dialogButton,
  newProgramModalButtonText: modalStyles.dialogButtonText,
  congratsModalBackdrop: modalStyles.dialogBackdrop,
  congratsModalContainer: modalStyles.dialogContainer,
  congratsModalTitle: modalStyles.dialogTitle,
  congratsModalButtonsContainer: modalStyles.dialogButtonsContainer,
  congratsModalButton: modalStyles.dialogButton,
  congratsModalButtonText: modalStyles.dialogButtonText,
  dropdowmEmptyText: componentStyles.dropdownEmptyText,
});
