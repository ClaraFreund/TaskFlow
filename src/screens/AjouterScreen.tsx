import { useTaches } from "@/context/TachesContext";
import { COULEURS } from "@/styles/couleurs";
import { router } from "expo-router";
import { useState } from "react";
import { Button, StyleSheet, TextInput, View } from "react-native";

export default function AjouterScreen() {
  const { ajouterTache } = useTaches();
  const [titre, setTitre] = useState("");
  const [categorie, setCategorie] = useState("");

  const formulaireValide = titre.trim() !== "" && categorie.trim() !== "";

  const valider = () => {
    if (!formulaireValide) return;
    ajouterTache(titre.trim(), categorie.trim());
    router.back(); // retour à l'écran d'accueil
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Titre de la tâche"
        placeholderTextColor={COULEURS.muted}
        value={titre}
        onChangeText={setTitre}
      />
      <TextInput
        style={styles.input}
        placeholder="Catégorie (Design, Dev, Setup, QA…)"
        placeholderTextColor={COULEURS.muted}
        value={categorie}
        onChangeText={setCategorie}
        onSubmitEditing={valider}
      />
      <Button title="Ajouter" onPress={valider} disabled={!formulaireValide} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    gap: 12,
    padding: 20,
    backgroundColor: COULEURS.blanc,
  },
  input: {
    borderWidth: 1,
    borderColor: COULEURS.muted,
    borderRadius: 4,
    paddingHorizontal: 8,
    paddingVertical: 8,
    color: COULEURS.texte,
    fontSize: 16,
  },
});
