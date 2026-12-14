import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { getExercises, saveExercises, Exercise, Category } from "../db/storage";
import { AddStatus } from "../types";

export { Exercise };

interface ExerciseContextType {
  exercises: Exercise[];
  loading: boolean;
  addExercise: (name: string, categories: Category[], notes: string) => Promise<AddStatus>;
  updateExercise: (id: string, name: string, categories: Category[], notes: string) => Promise<void>;
  deleteExercise: (id: string) => Promise<void>;
  importExercises: (exercises: Exercise[]) => Promise<void>;
}

const ExerciseContext = createContext<ExerciseContextType | undefined>(undefined);

export function ExerciseProvider({ children }: { children: ReactNode }) {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    const data = await getExercises();
    setExercises(data);
    setLoading(false);
  };

  const addExercise = async (name: string, categories: Category[], notes: string): Promise<AddStatus> => {
    const cleanedName = name.trim();
    if (!cleanedName) return "fieldEmpty";

    const generatedId = cleanedName.toLowerCase().replace(/\s+/g, "_");
    const alreadyExists = Boolean(exercises.find((ex) => ex.id === generatedId));
    if (alreadyExists) return "idExists";

    const newEx: Exercise = { id: generatedId, name: cleanedName, categories, notes };
    const updatedExercises = [...exercises, newEx];

    setExercises(updatedExercises);
    await saveExercises(updatedExercises);
    return "success";
  };

  const updateExercise = async (id: string, name: string, categories: Category[], notes: string) => {
    const cleanedName = name.trim();
    if (!cleanedName) return;

    const updatedExercises = exercises.map((ex) => {
      if (ex.id === id) {
        return { ...ex, name: cleanedName, categories, notes };
      }
      return ex;
    });

    setExercises(updatedExercises);
    await saveExercises(updatedExercises);
  };

  const deleteExercise = async (id: string) => {
    const updatedExercises = exercises.filter((ex) => ex.id !== id);
    setExercises(updatedExercises);
    await saveExercises(updatedExercises);
  };

  const importExercises = async (importedExercises: Exercise[]) => {
    setExercises(importedExercises);
    await saveExercises(importedExercises);
  };
  
  return (
    <ExerciseContext.Provider 
      value={{ 
	exercises, 
	loading, 
	addExercise, 
	updateExercise, 
	deleteExercise,
	importExercises,
      }}>
      {children}
    </ExerciseContext.Provider>
  );
}

export function useExercises() {
  const context = useContext(ExerciseContext);
  if (!context) {
    throw new Error("useExercises must be used within an ExerciseProvider");
  }
  return context;
}
