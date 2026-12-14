import AsyncStorage from "@react-native-async-storage/async-storage";

const EXERCISES_KEY = "@sportapp_exercises";
const PROGRAMS_KEY = "@sportapp_programs";
const PLANNING_KEY = "@sportapp_planning";
const CATEGORIES_KEY = "@sportapp_categories";

export interface Category {
  id: string;
  name: string;
}

export interface Exercise {
  id: string;
  name: string;
  categories: Category[];
  notes: string;
}

export interface BlocItem {
  instanceId: string;
  exercise: Exercise;
  reps: string | number;
  type?: "reps" | "seconds" | "s";
  breakTime: string | number;
  duration?: string | number;
}

export interface Bloc {
  blocId: string;
  items: BlocItem[];
  reps: number;
  repsBreakTime: number;
  finalBreakTime: number;
}

export interface Program {
  id: string;
  name: string;
  blocs: Bloc[];
  categories: Category[];
}

export interface PlanningEntry {
  id: string;
  program_id: string;
  weekday: string;
  repeat: number;
  start_date: string;
  end_date?: string;
}

// --- EXERCICES ---
export async function getExercises(): Promise<Exercise[]> {
  try {
    const data = await AsyncStorage.getItem(EXERCISES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Erreur lecture exercices", error);
    return [];
  }
}

export async function saveExercises(exercises: Exercise[]): Promise<void> {
  try {
    await AsyncStorage.setItem(EXERCISES_KEY, JSON.stringify(exercises));
  } catch (error) {
    console.error("Erreur sauvegarde exercices", error);
  }
}

// --- PROGRAMMES ---
export async function getPrograms(): Promise<Program[]> {
  try {
    const data = await AsyncStorage.getItem(PROGRAMS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error getting programs", error);
    return [];
  }
}

export async function savePrograms(programs: Program[]): Promise<void> {
  try {
    await AsyncStorage.setItem(PROGRAMS_KEY, JSON.stringify(programs));
  } catch (error) {
    console.error("Error when saving programs", error);
  }
}

// --- CATEGORIES ---
export async function getCategories(): Promise<Category[]> {
  try {
    const data = await AsyncStorage.getItem(CATEGORIES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error getting categories", error);
    return [];
  }
}

export async function saveCategories(categories: Category[]): Promise<void> {
  try {
    await AsyncStorage.setItem(CATEGORIES_KEY, JSON.stringify(categories));
  } catch (error) {
    console.error("Error when saving categories", error);
  }
}

// --- PLANNING ---
export async function getPlanningEntries(): Promise<PlanningEntry[]> {
  try {
    const data = await AsyncStorage.getItem(PLANNING_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Error getting planning data", error);
    return [];
  }
}

export async function savePlanningEntries(entries: PlanningEntry[]): Promise<void> {
  try {
    await AsyncStorage.setItem(PLANNING_KEY, JSON.stringify(entries));
  } catch (error) {
    console.error("Error when saving planning entries", error);
  }
}
