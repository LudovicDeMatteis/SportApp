import { Stack } from 'expo-router';
import { ExerciseProvider } from "../context/ExerciseContext";
import { ProgramProvider } from "../context/ProgramContext";
import { CategoryProvider } from "../context/CategoriesContext";
import { PlanningProvider } from "../context/PlanningContext";

export default function RootLayout() {
  return (
    <ExerciseProvider>
      <ProgramProvider>
        <CategoryProvider>
          <PlanningProvider>
            <Stack>
              <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            </Stack>
          </PlanningProvider>
        </CategoryProvider>
      </ProgramProvider>
    </ExerciseProvider>
  );
}
