import React, { useState, useEffect, useRef } from "react";
import { Text, View, Pressable, Modal } from "react-native";
import { useLocalSearchParams, Stack, router } from "expo-router";
import { commonStyles, workoutStyles, modalStyles, theme } from "../../../styles";
import { Ionicons } from "@expo/vector-icons";
import { useAudioPlayer } from "expo-audio";

import { usePrograms, Bloc } from "../../../context/ProgramContext";
import { CategoryBubbles } from "../../../components/CategoryBubbles";
import { ProgressRing } from "../../../components/ProgressRing";

export default function ProgramStartScreen() {
  const { id } = useLocalSearchParams();
  const { programs } = usePrograms();
  
  const [currentBlocIndex, setCurrentBlocIndex] = useState<number>(0);
  const [currentBlocRepsCounter, setCurrentBlocRepsCounter] = useState<number>(1);
  const [currentBlocItemIndex, setCurrentBlocItemIndex] = useState<number>(0);
  
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [time, setTime] = useState<number>(0);
  const [totalDuration, setTotalDuration] = useState<number>(0);
  const [hasStarted, setHasStarted] = useState<boolean>(false);
  const [isOnExerciseBreak, setIsOnExerciseBreak] = useState<boolean>(false);
  const [isOnBlocBreak, setIsOnBlocBreak] = useState<boolean>(false);
  const [hasStartedProgram, setHasStartedProgram] = useState<boolean>(false);
  const [isSoundEnabled, setIsSoundEnabled] = useState<boolean>(true);
  const [showCongratsModal, setShowCongratsModal] = useState<boolean>(false);
  const [showNotesModal, setShowNotesModal] = useState<boolean>(false);
  
  const intervalRef = useRef<any>(null);
  const startTimeRef = useRef<number>(0);
  const hasPlayedCountdownSoundRef = useRef<boolean>(false);
  const isSoundEnabledRef = useRef<boolean>(true);

  const playerStartEx = useAudioPlayer(require("../../../../assets/sounds/censor-beep-3.mp3"));

  useEffect(() => {
    isSoundEnabledRef.current = isSoundEnabled;
    if (!isSoundEnabled) {
      try {
        playerStartEx.pause();
      } catch (e) {
        console.log("Erreur mise en pause du son :", e);
      }
    }
  }, [isSoundEnabled, playerStartEx]);

  const program = programs.find((prg) => prg.id === id);
  if (!program) {
    return (
      <View style={commonStyles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <Text style={commonStyles.headerTitle}>Programme introuvable</Text>
      </View>
    );
  }
  
  const programBlocs: Bloc[] = program.blocs || [];
  const currentBloc = programBlocs[currentBlocIndex];
  const currentItem = currentBloc?.items[currentBlocItemIndex];

  useEffect(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
    setHasStarted(false);
    hasPlayedCountdownSoundRef.current = false;

    let initialDuration = 0;

    if (isOnExerciseBreak) {
      initialDuration = Number(currentItem?.breakTime) || 0;
      setTime(initialDuration);
      setTotalDuration(initialDuration);
    } else if (isOnBlocBreak) {
      const isLastTourOfBloc = currentBlocRepsCounter >= (currentBloc?.reps || 1);
      initialDuration = isLastTourOfBloc 
        ? (currentBloc?.finalBreakTime || 0) 
        : (currentBloc?.repsBreakTime || 0);
      setTime(initialDuration);
      setTotalDuration(initialDuration);
    } else {
      if (currentItem?.type === "seconds" || currentItem?.type === "s") {
        initialDuration = Number(currentItem?.reps) || 0;
        setTime(initialDuration);
        setTotalDuration(initialDuration);
      } else {
        setTime(0);
        setTotalDuration(0);
      }
    }

    if (hasStartedProgram) {
      const timer = setTimeout(() => {
        startTimer(initialDuration);
      }, 150);
      return () => clearTimeout(timer);
    }
  }, [currentBlocIndex, currentBlocItemIndex, currentBlocRepsCounter, isOnExerciseBreak, isOnBlocBreak]);

  const playStartExSound = async () => {
    if (!isSoundEnabledRef.current) return;
    try {
      await playerStartEx.seekTo(0);
      playerStartEx.play();
    } catch (e) {
      console.log("Erreur lecture son :", e);
    }
  };

  const toggleSound = () => {
    setIsSoundEnabled((prev) => !prev);
  };

  const startTimer = (durationOverride?: number) => {
    if (intervalRef.current) return;
    setHasStartedProgram(true);
    const isCountdown = isOnExerciseBreak || isOnBlocBreak || (currentItem?.type === "seconds" || currentItem?.type === "s");
    const targetDuration = durationOverride !== undefined ? durationOverride : time;
    if (targetDuration <= 0 && isCountdown) return; 

    startTimeRef.current = Date.now();
    const initialTime = time;

    intervalRef.current = setInterval(() => {
      const elapsed = Math.floor((Date.now() - startTimeRef.current) / 1000);

      if (isCountdown) {
        const remaining = targetDuration - elapsed;
        if (remaining <= 1 && !hasPlayedCountdownSoundRef.current) {
          hasPlayedCountdownSoundRef.current = true;
          playStartExSound();
        }
        if (remaining <= 0) {
          setTime(0);
          clearInterval(intervalRef.current);
          intervalRef.current = null;
          setIsRunning(false);
          gotoNextExercise();
        } else {
          setTime(remaining);
        }
      } else {
        setTime(initialTime + elapsed);
      }
    }, 1000);

    setHasStarted(true);
    setIsRunning(true);
  };

  const onPressPlay = () => {
    startTimer();
  };

  const onPressPause = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
  };

  const handleEndProgram = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
    setShowCongratsModal(true);
  };

  const gotoNextExercise = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);

    const isLastItemInBloc = currentBlocItemIndex === currentBloc.items.length - 1;
    const isLastBloc = currentBlocIndex === programBlocs.length - 1;
    const maxBlocReps = Number(currentBloc.reps) || 1;
    const isLastRepOfBloc = currentBlocRepsCounter >= maxBlocReps;

    if (isLastItemInBloc && isLastBloc && isLastRepOfBloc) {
      handleEndProgram();
      return;
    }

    if (!isOnExerciseBreak && !isOnBlocBreak) {
      if (isLastItemInBloc) {
        setIsOnBlocBreak(true);
      } else {
        setIsOnExerciseBreak(true);
      }
      return;
    }

    if (isOnExerciseBreak) {
      setIsOnExerciseBreak(false);
      setCurrentBlocItemIndex(currentBlocItemIndex + 1);
      return;
    }

    if (isOnBlocBreak) {
      setIsOnBlocBreak(false);
      
      if (currentBlocRepsCounter < maxBlocReps) {
        setCurrentBlocRepsCounter(currentBlocRepsCounter + 1);
        setCurrentBlocItemIndex(0);
      } else {
        if (isLastBloc) {
          handleEndProgram();
        } else {
          setCurrentBlocIndex(currentBlocIndex + 1);
          setCurrentBlocRepsCounter(1);
          setCurrentBlocItemIndex(0);
        }
      }
    }
  };

  const gotoPreviousExercise = () => {
    clearInterval(intervalRef.current);
    intervalRef.current = null;
    setIsRunning(false);
    setIsOnExerciseBreak(false);
    setIsOnBlocBreak(false);

    if (currentBlocIndex === 0 && currentBlocItemIndex === 0 && currentBlocRepsCounter === 1) return;

    if (currentBlocItemIndex > 0) {
      setCurrentBlocItemIndex(currentBlocItemIndex - 1);
    } else {
      const prevBlocIndex = currentBlocIndex - 1;
      const prevBloc = programBlocs[prevBlocIndex];

      if (currentBlocRepsCounter > 1) {
        setCurrentBlocRepsCounter(currentBlocRepsCounter - 1);
        setCurrentBlocItemIndex(currentBloc.items.length - 1);
      } else if (prevBlocIndex >= 0) {
        setCurrentBlocIndex(prevBlocIndex);
        setCurrentBlocRepsCounter(Number(prevBloc.reps) || 1);
        setCurrentBlocItemIndex(prevBloc.items.length - 1);
      }
    }
  };

  useEffect(() => {
    return () => clearInterval(intervalRef.current);
  }, []);

  if (!currentItem) {
    return (
      <View style={commonStyles.container}>
        <Stack.Screen options={{ headerShown: false }} />
        <Text style={commonStyles.headerTitle}>Aucun exercice dans ce programme</Text>
      </View>
    );
  }

  const isCountdownMode = isOnExerciseBreak || isOnBlocBreak || (currentItem.type === "seconds" || currentItem.type === "s");
  const ringProgress = isCountdownMode
    ? (totalDuration > 0 ? time / totalDuration : 1)
    : 1;
  const ringActiveColor = (isOnBlocBreak || isOnExerciseBreak) ? theme.colors.success : theme.colors.danger;

  return (
    <View style={commonStyles.container}>
      <Stack.Screen options={{ headerShown: false }} />

      {/* Header */}
      <View style={commonStyles.headerRow}>
	<Pressable onPress={() => router.back()}>
	  <Ionicons name="arrow-back-circle-outline" size={35} color={theme.colors.primary} />
	</Pressable>
	<Text style={commonStyles.headerTitleCentered}>{program.name}</Text>
        <Pressable onPress={toggleSound} style={workoutStyles.soundButton} accessibilityLabel={isSoundEnabled ? "Couper le son" : "Activer le son"}>
          <Ionicons
            name={isSoundEnabled ? "volume-high-outline" : "volume-mute-outline"}
            size={24}
            color={isSoundEnabled ? theme.colors.primary : theme.colors.textMuted}
          />
        </Pressable>
      </View>

      {(isOnBlocBreak || isOnExerciseBreak) ? (
        <View style={workoutStyles.cardInfoRest}>
          <Text style={workoutStyles.blocIndicator}>Bloc {currentBlocIndex + 1} (Tour {currentBlocRepsCounter}/{currentBloc.reps})</Text>
          <Text style={workoutStyles.exerciseName}>Pause</Text>
          <View style={workoutStyles.targetBadge}>
            <Text style={workoutStyles.targetText}>
              {isOnExerciseBreak ? "Pause entre les exercices" : "Pause de fin de bloc"}
            </Text>
          </View>
        </View>
      ) : (
        <View style={workoutStyles.cardInfoWork}>
          <Text style={workoutStyles.blocIndicator}>Bloc {currentBlocIndex + 1} (Tour {currentBlocRepsCounter}/{currentBloc.reps})</Text>
          <View style={workoutStyles.exerciseNameRow}>
            <Text style={workoutStyles.exerciseName}>{currentItem.exercise.name}</Text>
          </View>

          <View style={workoutStyles.targetBadge}>
            <Text style={workoutStyles.targetText}>
              {(currentItem.type === "seconds" || currentItem.type === "s")
                ? `Durée : ${currentItem.reps} s` 
                : `Répétitions : ${currentItem.reps}`}
            </Text>
          </View>

          {/* Bouton pour afficher les consignes/notes de l'exercice */}
          {currentItem.exercise?.notes ? (
            <Pressable
              onPress={() => setShowNotesModal(true)}
              style={workoutStyles.notesToggleBtn}
            >
              <Ionicons name="document-text-outline" size={16} color={theme.colors.primary} />
              <Text style={workoutStyles.notesToggleText}>Consignes & Notes</Text>
            </Pressable>
          ) : null}
        </View>
      )}

      {/* Visual Dynamic Countdown Progress Ring & Timer */}
      <Pressable onPress={isRunning ? onPressPause : onPressPlay} style={{ alignSelf: "center", marginVertical: theme.spacing.lg }}>
        <ProgressRing
          progress={ringProgress}
          activeColor={ringActiveColor}
          trackColor={theme.colors.border}
          size={180}
          strokeWidth={10}
        >
          <View style={workoutStyles.timerContainer}>
            <Text style={workoutStyles.timerText}>{time}s</Text>
          </View>
        </ProgressRing>
      </Pressable>

      <View style={workoutStyles.cardInfoNext}>
        <Text style={workoutStyles.blocIndicator}>Prochain exercice :</Text>
        <Text style={workoutStyles.exerciseName}>
          {
            (currentBlocItemIndex === currentBloc.items.length - 1) 
              ? (
                  (currentBlocRepsCounter === Number(currentBloc.reps))
                  ? (
                    (currentBlocIndex === programBlocs.length - 1)
                    ? "Fin !"
                    : programBlocs[currentBlocIndex + 1].items[0].exercise.name
                  )
                  : currentBloc.items[0].exercise.name
                )
              : currentBloc.items[currentBlocItemIndex + 1].exercise.name
          }
        </Text>
      </View>

      {/* Boutons de contrôle */}
      <View style={workoutStyles.controlsRow}>
        <Pressable onPress={gotoPreviousExercise} style={workoutStyles.controlButton}>
          <Ionicons name="play-skip-back-outline" size={28} color={theme.colors.primary} />
        </Pressable>

        <Pressable onPress={isRunning ? onPressPause : onPressPlay} style={workoutStyles.playButton}>
          <Ionicons name={isRunning ? "pause" : "play"} size={36} color={theme.colors.textWhite} />
        </Pressable>

        <Pressable onPress={gotoNextExercise} style={workoutStyles.controlButton}>
          <Ionicons name="play-skip-forward-outline" size={28} color={theme.colors.primary} />
        </Pressable>
      </View>

      {/* Modale de félicitations */}
      <Modal
        visible={showCongratsModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowCongratsModal(false)}
      >
        <Pressable style={modalStyles.dialogBackdrop} onPress={() => setShowCongratsModal(false)}>
          <View style={modalStyles.dialogContainer}>
            <Text style={modalStyles.dialogTitle}> Fin du programme ! </Text>
            <Text style={modalStyles.dialogTitle}> Bravo ! </Text>
            <Pressable style={modalStyles.dialogButton} onPress={() => { setShowCongratsModal(false); router.back(); }}>
              <Ionicons name="close-outline" size={20} color={theme.colors.textWhite} />
              <Text style={modalStyles.dialogButtonText}>Sortir</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>

      {/* Modale de consignes & notes de l'exercice */}
      <Modal
        visible={showNotesModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowNotesModal(false)}
      >
        <Pressable style={modalStyles.dialogBackdrop} onPress={() => setShowNotesModal(false)}>
          <View style={[modalStyles.dialogContainer, { width: "85%", padding: theme.spacing.lg }]}>
            <View style={commonStyles.rowBetween}>
              <Text style={modalStyles.dialogTitle}>{currentItem.exercise.name}</Text>
            </View>
            {currentItem.exercise.categories ? (
              <CategoryBubbles categories={currentItem.exercise.categories || []} />
            ) : null}
            <View style={[commonStyles.notesCard, { marginTop: theme.spacing.md, width: "100%" }]}>
              <Text style={commonStyles.notesTitle}>Notes</Text>
              <Text style={commonStyles.notesText}>
                {currentItem.exercise.notes || "Aucune note particulière pour cet exercice."}
              </Text>
            </View>
            <Pressable
              style={modalStyles.dialogButton}
              onPress={() => setShowNotesModal(false)}
            >
              <Text style={modalStyles.dialogButtonText}>Fermer</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </View>
  );
}
