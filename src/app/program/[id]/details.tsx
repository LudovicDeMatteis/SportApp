import React, { useState } from "react";
import { Text, View, Pressable, FlatList } from "react-native";
import { useLocalSearchParams, Stack, router } from "expo-router";
import { commonStyles, componentStyles, workoutStyles, theme } from "../../../styles";
import { Ionicons } from "@expo/vector-icons";

import { usePrograms } from "../../../context/ProgramContext";
import { ProgramOptionsModal } from "../../../components/ProgramOptionsModal";
import { DeleteConfirmModal } from "../../../components/DeleteConfirmModal";
import { CategoryBubbles } from "../../../components/CategoryBubbles";

export default function ProgramDetailScreen() {
  const { id } = useLocalSearchParams();
  const { programs, deleteProgram } = usePrograms();
  const [showOptions, setShowOptions] = useState<boolean>(false);
  const [deleteProgramConfirm, setDeleteProgramConfirm] = useState<boolean>(false);

  const program = programs.find((prg) => prg.id === id);
  if (!program) {
    return (
      <View style={commonStyles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <Text style={commonStyles.headerTitle}>Programme introuvable</Text>
      </View>
    );
  }

  const handleMoreOptions = () => {
    setShowOptions(true);
  };

  const handleEditProgram = () => {
    setShowOptions(false);
    router.push(`/program/${id}/edit`);
  };

  const handleDeleteProgram = () => {
    setShowOptions(false);
    setDeleteProgramConfirm(true);
  };

  const deleteProgramFromList = () => {
    setDeleteProgramConfirm(false);
    deleteProgram(String(id));
    router.back();
  };

  const handleStartProgram = () => {
    setShowOptions(false);
    router.push(`/program/${id}/start`);
  };

  return (
    <View style={commonStyles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={commonStyles.headerRow}>
        <Pressable onPress={() => router.back()}>
          <Ionicons name="arrow-back-circle-outline" size={35} color={theme.colors.primary} />
        </Pressable>
        <Text style={commonStyles.headerTitleCentered}>
          {program.name}
        </Text>
        <Pressable onPress={handleMoreOptions}>
          <Ionicons name="ellipsis-horizontal-outline" size={35} color={theme.colors.primary} />
        </Pressable>
      </View>

      <View style={commonStyles.center}>
        <CategoryBubbles categories={program.categories || []} />
      </View>

      <View style={commonStyles.flex1}>
        <FlatList
          data={program.blocs}
          keyExtractor={(item) => item.blocId}
          renderItem={({ item, index }) => (
            <View style={componentStyles.filterSection}>
                <View style={componentStyles.PrgBlocCard}>
		  <View style={commonStyles.rowCenter}>
		    <Text style={componentStyles.PrgDetailsBlocTitle}> Bloc {index + 1} </Text>
                  </View>
		  <View style={commonStyles.rowCenter}>
		    <Ionicons name="reload-outline" size={16} color={theme.colors.primary} />
		    <Text style={componentStyles.blocCardTitle}> {item.reps} {Number(item.reps) > 1 ? "tours" : "tour"} </Text>
		    <Ionicons name="hourglass-outline" size={16} color={theme.colors.primary} />
		    <Text style={componentStyles.blocCardTitle}> {item.repsBreakTime} s de pause </Text>
                  </View>

                  {item.items.map((exerciseItem, exIndex) => (
                    <View key={exerciseItem.instanceId || exIndex}>
		      <Pressable onPress={() => router.push(`/exercise/${exerciseItem.exercise.id}`)}>
			<View style={commonStyles.card}>
			  <View style={commonStyles.rowBetween}>
			    <View style={commonStyles.flex1}>
			      <Text style={commonStyles.cardTitle}>{exerciseItem.exercise.name}</Text>
			    </View>
			    <Text style={componentStyles.blocCardExerciseDetails}>
			      {exerciseItem.reps ? `${exerciseItem.reps} ${exerciseItem.type === "reps" ? "reps" : "s"}` : ""} 
			      {exerciseItem.breakTime ? ` (pause: ${exerciseItem.breakTime}s)` : ""}
			    </Text>
			    <Ionicons name="chevron-forward" size={20} color={theme.colors.textMuted} style={commonStyles.iconMarginLeft} />
			  </View>
			</View>
		      </Pressable>
                    </View>
                  ))}
		  <View style={commonStyles.rowCenter}>
		    <Ionicons name="hourglass-outline" size={16} color={theme.colors.primary} />
		    <Text style={componentStyles.blocCardTitle}> Temps de pause final : {item.finalBreakTime} s </Text>
                  </View>
                </View>
            </View>
          )}
        />
      </View>

      <ProgramOptionsModal
        visible={showOptions}
        onClose={() => setShowOptions(false)}
        onEdit={handleEditProgram}
        onDelete={handleDeleteProgram}
	onStartProgram={handleStartProgram}
      />

      <DeleteConfirmModal
	title={"Supprimer le programme ?"}
        visible={deleteProgramConfirm}
        onClose={() => setDeleteProgramConfirm(false)}
        onConfirm={deleteProgramFromList}
      />

      <Pressable style={workoutStyles.programStartButton} onPress={handleStartProgram}>
	<Ionicons name="stopwatch-outline" size={24} color={theme.colors.textWhite} />
	<Text style={workoutStyles.programStartButtonText}>Lancer le programme</Text>
      </Pressable>
    </View>
  );
}
