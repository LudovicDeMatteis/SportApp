import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { getPlanningEntries, savePlanningEntries, PlanningEntry } from "../db/storage";

export { PlanningEntry };

interface PlanningContextType {
  planningEntries: PlanningEntry[];
  loading: boolean;
  addEntry: (
    id: string,
    program_id: string,
    weekday: string,
    repeat: number,
    start_date: string,
    end_date: string
  ) => Promise<string>;
  deleteEntry: (id: string) => Promise<void>;
  importEntries: (planningEntries: PlanningEntry[]) => Promise<void>;
  updateEntry: (updatedEntry: PlanningEntry) => Promise<string>;
}

const PlanningContext = createContext<PlanningContextType | undefined>(undefined);

export function PlanningProvider({ children }: { children: ReactNode }) {
  const [planningEntries, setEntries] = useState<PlanningEntry[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    loadInitialData();
  }, []);

  const loadInitialData = async () => {
    const data = await getPlanningEntries();
    setEntries(data);
    setLoading(false);
  };

  const addEntry = async (
    id: string,
    program_id: string,
    weekday: string,
    repeat: number,
    start_date: string,
    end_date: string
  ) => {
    const alreadyExists = Boolean(planningEntries.find((entry) => entry.id === id));
    if (alreadyExists) return "idExists";

    const newEntry: PlanningEntry = { 
      id: id,
      program_id: program_id,
      weekday: weekday,
      repeat: repeat,
      start_date: start_date,
      end_date: end_date,
    };
    const updatedEntries = [...planningEntries, newEntry];

    setEntries(updatedEntries);
    await savePlanningEntries(updatedEntries);
    return "saved";
  };

  const deleteEntry = async (id: string) => {
    const updatedEntries = planningEntries.filter((entry) => entry.id !== id);
    setEntries(updatedEntries);
    await savePlanningEntries(updatedEntries);
  };

  const importEntries = async (importedEntries: PlanningEntry[]) => {
    setEntries(importedEntries);
    await savePlanningEntries(importedEntries);
  };

  const updateEntry = async (updatedEntry: PlanningEntry) => {
    const exists = Boolean(planningEntries.find((entry) => String(entry.id) === String(updatedEntry.id)));
    if (!exists) return "notFound";

    const updatedEntries = planningEntries.map((entry) =>
      String(entry.id) === String(updatedEntry.id) ? updatedEntry : entry
    );

    setEntries(updatedEntries);
    await savePlanningEntries(updatedEntries);
    return "saved";
  };

  return (
    <PlanningContext.Provider 
      value={{ 
	planningEntries, 
	loading, 
	addEntry, 
	deleteEntry, 
	importEntries,
	updateEntry,
      }}>
      {children}
    </PlanningContext.Provider>
  );
}

export function usePlanningEntries() {
  const context = useContext(PlanningContext);
  if (!context) {
    throw new Error("usePlanningEntries must be used within an PlanningProvider");
  }
  return context;
}
