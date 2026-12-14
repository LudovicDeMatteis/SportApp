import React from "react";
import {
  Text,
  View,
  Pressable,
  Alert,
  Platform,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { commonStyles, modalStyles, theme } from "../../styles";

import { usePrograms } from "../../context/ProgramContext";
import { useExercises } from "../../context/ExerciseContext";
import { useCategories } from "../../context/CategoriesContext";
import { usePlanningEntries } from "../../context/PlanningContext";

import { File, Paths } from "expo-file-system";
import * as Sharing from "expo-sharing";
import * as DocumentPicker from "expo-document-picker";

export default function OptionsScreen() {
  const { programs, importPrograms } = usePrograms();
  const { exercises, importExercises } = useExercises();
  const { categories, importCategories } = useCategories();
  const { planningEntries, importEntries } = usePlanningEntries();

  const handleExportJSON = async () => {
    try {
      const databaseExport = {
        version: "1.0",
        exportDate: new Date().toISOString(),
        programs,
        exercises,
        categories,
        planningEntries,
      };

      const jsonString = JSON.stringify(databaseExport, null, 2);
      const filename = `workout_db_${Date.now()}.json`;

      if (Platform.OS === "web") {
        const blob = new Blob([jsonString], {
          type: "application/json",
        });

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = filename;

        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        URL.revokeObjectURL(url);
        return;
      }

      const file = new File(Paths.cache, filename);

      file.create();
      await file.write(jsonString);

      const sharingAvailable = await Sharing.isAvailableAsync();

      if (!sharingAvailable) {
        Alert.alert(
          "Erreur",
          "Le partage n'est pas disponible sur cet appareil."
        );
        return;
      }

      await Sharing.shareAsync(file.uri, {
        dialogTitle: "Exporter la base de données",
        mimeType: "application/json",
        UTI: "public.json",
      });

    } catch (error) {
      console.error("Erreur export JSON :", error);
      const message = error instanceof Error ? error.message : String(error);
      Alert.alert("Erreur d'exportation", message);
    }
  };

  const processImportedJson = async (jsonContent: string) => {
    try {
      const parsedData = JSON.parse(jsonContent);

      if (
        !parsedData ||
        typeof parsedData !== "object" ||
        Array.isArray(parsedData)
      ) {
        Alert.alert(
          "Format invalide",
          "Le fichier JSON ne contient pas un objet valide."
        );
        return;
      }

      if (
        !parsedData.programs &&
        !parsedData.exercises &&
        !parsedData.categories &&
        !parsedData.planningEntries
      ) {
        Alert.alert(
          "Format invalide",
          "Ce fichier JSON ne contient pas de données d'entraînement valides."
        );
        return;
      }

      if (parsedData.programs !== undefined) {
        if (!Array.isArray(parsedData.programs)) {
          throw new Error("Le format des programmes est invalide.");
        }
        await importPrograms(parsedData.programs);
      }

      if (parsedData.exercises !== undefined) {
        if (!Array.isArray(parsedData.exercises)) {
          throw new Error("Le format des exercices est invalide.");
        }
        await importExercises(parsedData.exercises);
      }

      if (parsedData.categories !== undefined) {
        if (!Array.isArray(parsedData.categories)) {
          throw new Error("Le format des catégories est invalide.");
        }
        await importCategories(parsedData.categories);
      }

      if (parsedData.planningEntries !== undefined) {
        if (!Array.isArray(parsedData.planningEntries)) {
          throw new Error("Le format du planning est invalide.");
        }
        await importEntries(parsedData.planningEntries);
      }

      Alert.alert(
        "Succès",
        "Les données ont été importées avec succès !"
      );

    } catch (error) {
      console.error("Erreur traitement JSON :", error);
      const message = error instanceof Error ? error.message : String(error);
      Alert.alert("Erreur de lecture JSON", message);
    }
  };

  const handleImportJSON = async () => {
    if (Platform.OS === "web") {
      const input = document.createElement("input");
      input.type = "file";
      input.accept = ".json,application/json";

      input.onchange = (event: any) => {
        const file = event.target.files?.[0];
        if (!file) return;

        if (!file.name.toLowerCase().endsWith(".json")) {
          Alert.alert(
            "Erreur",
            "Veuillez sélectionner un fichier au format JSON."
          );
          return;
        }

        const reader = new FileReader();
        reader.onload = async (e) => {
          const content = e.target?.result;
          if (typeof content !== "string") {
            Alert.alert(
              "Erreur",
              "Impossible de lire le contenu du fichier."
            );
            return;
          }
          await processImportedJson(content);
        };

        reader.onerror = () => {
          Alert.alert(
            "Erreur",
            "Impossible de lire le fichier sélectionné."
          );
        };

        reader.readAsText(file);
      };

      input.click();
      return;
    }

    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: "*/*",
        copyToCacheDirectory: true,
        multiple: false,
      });

      if (result.canceled || !result.assets?.length) {
        return;
      }

      const asset = result.assets[0];

      if (!asset.name?.toLowerCase().endsWith(".json")) {
        Alert.alert(
          "Format incorrect",
          "Veuillez sélectionner un fichier au format .json"
        );
        return;
      }

      const file = new File(asset.uri);
      const content = await file.text();

      if (!content || content.trim().length === 0) {
        Alert.alert(
          "Fichier vide",
          "Le fichier JSON sélectionné ne contient aucune donnée."
        );
        return;
      }

      await processImportedJson(content);

    } catch (error) {
      console.error("Erreur détaillée import Android :", error);
      const message = error instanceof Error ? error.message : String(error);
      Alert.alert(
        "Erreur d'importation",
        `Impossible d'importer le fichier depuis l'appareil.\n\nDétail : ${message}`
      );
    }
  };

  return (
    <View style={commonStyles.container}>
      <View style={commonStyles.headerRowCompact}>
        <Text style={commonStyles.headerTitle}>
          Options
        </Text>
      </View>

      <Text style={commonStyles.inputTitle}>
        Sauvegarde et restauration
      </Text>

      {/* EXPORTATION */}
      <Pressable
        style={commonStyles.optionsButton}
        onPress={handleExportJSON}
      >
        <Ionicons
          name="download-outline"
          size={20}
          color={theme.colors.textWhite}
          style={commonStyles.iconMarginRight}
        />
        <Text style={modalStyles.dialogButtonText}>
          Exporter la DB (JSON)
        </Text>
      </Pressable>

      {/* IMPORTATION */}
      <Pressable
        style={commonStyles.optionsButton}
        onPress={handleImportJSON}
      >
        <Ionicons
          name="push-outline"
          size={20}
          color={theme.colors.textWhite}
          style={commonStyles.iconMarginRight}
        />
        <Text style={modalStyles.dialogButtonText}>
          Importer une DB (JSON)
        </Text>
      </Pressable>
    </View>
  );
}
