import React, { useState } from "react";
import { Text, View, FlatList, Pressable, ScrollView } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router"; 
import { commonStyles, theme } from "../../styles";
import { usePrograms } from "../../context/ProgramContext";
import { NewProgramModal } from "../../components/NewProgramModal";

export default function ProgrammesScreen() {
  const { programs, addEmptyProgram } = usePrograms();

  const [isAddingProgram, setIsAddingProgram] = useState<boolean>(false);
  const [newProgramName, setNewProgramName] = useState("");
  const [newProgramNameExistsError, setNewProgramNameExistsError] = useState<boolean>(false);
  const [newProgramNameEmptyError, setNewProgramNameEmptyError] = useState<boolean>(false);

  const handleAddProgram = () => {
    setIsAddingProgram(true);
  };
  
  const acceptNewProgram = async () => {
    setNewProgramNameExistsError(false);
    setNewProgramNameEmptyError(false);
    const newProgramId = await addEmptyProgram(newProgramName);
    if (newProgramId === "fieldEmpty") {
      setNewProgramNameEmptyError(true);
      return;
    }
    if (newProgramId === "idExists") {
      setNewProgramNameExistsError(true);
      return;
    }
    setIsAddingProgram(false);
    setNewProgramName("");
    router.push(`/program/${newProgramId}/edit`);
  };

  const declineNewProgram = () => {
    setIsAddingProgram(false);
    setNewProgramName("");
    setNewProgramNameExistsError(false);
    setNewProgramNameEmptyError(false);
  };
  
  return (
    <View style={commonStyles.container}>
      <View style={commonStyles.headerRow}>
        <View>
          <Text style={commonStyles.headerTitle}>Mes programmes</Text>
          <Text style={commonStyles.subtitle}>{programs.length} programmes enregistrés</Text>
        </View>
        <Pressable style={commonStyles.primaryButton} onPress={handleAddProgram}>
          <Ionicons name="add-outline" size={24} color={theme.colors.textWhite}/>
        </Pressable>
      </View>

      <FlatList
        data={programs}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Pressable
            onPress={() => {
              router.push(`/program/${item.id}/details`);
            }}
          >
            <View style={commonStyles.card}>
              <View style={commonStyles.rowBetween}>
                <ScrollView
                  horizontal
                  nestedScrollEnabled
                  showsHorizontalScrollIndicator={false}
                  style={commonStyles.flex1}
                >
                  <Text style={commonStyles.cardTitle} numberOfLines={1}>
                    {item.name}
                  </Text>
                </ScrollView>
                <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} style={commonStyles.iconMarginLeft} />
              </View>
            </View>
          </Pressable>
        )}
      />
      <NewProgramModal
        visible={isAddingProgram}
        onClose={declineNewProgram}
        onConfirm={acceptNewProgram}
        programName={newProgramName}
        setProgramName={setNewProgramName}
        programNameExistsError={newProgramNameExistsError}
        programNameEmptyError={newProgramNameEmptyError}
      />
    </View>
  );
}
