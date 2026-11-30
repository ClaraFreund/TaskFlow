import { useTaches } from "@/context/TachesContext";
import { COULEURS } from "@/styles/couleurs";
import { router } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

const CATEGORIES = ["Design", "Dev", "Setup", "QA"];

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
    <View style={styles.ecran}>
      <TextInput
        style={styles.champ}
        placeholder="Titre de la tâche"
        placeholderTextColor={COULEURS.muted}
        value={titre}
        onChangeText={setTitre}
        autoFocus
        returnKeyType="next"
      />
      <TextInput
        style={styles.champ}
        placeholder="Catégorie"
        placeholderTextColor={COULEURS.muted}
        value={categorie}
        onChangeText={setCategorie}
        returnKeyType="done"
        onSubmitEditing={valider}
      />

      {/* Raccourcis : remplissent le champ catégorie */}
      <View style={styles.puces}>
        {CATEGORIES.map((c) => (
          <Pressable
            key={c}
            onPress={() => setCategorie(c)}
            style={[styles.puce, categorie === c && styles.puceActive]}
          >
            <Text style={styles.puceTexte}>{c}</Text>
          </Pressable>
        ))}
      </View>

      <Pressable
        onPress={valider}
        disabled={!formulaireValide}
        style={({ pressed }) => [
          styles.bouton,
          !formulaireValide && styles.boutonInactif,
          pressed && styles.enfonce,
        ]}
      >
        <Text style={styles.boutonTexte}>Ajouter la tâche</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    gap: 12,
    padding: 16,
    backgroundColor: COULEURS.fond,
  },
  champ: {
    paddingHorizontal: 12,
    paddingVertical: 10,
    borderWidth: 1,
    borderColor: COULEURS.bordure,
    borderRadius: 8,
    backgroundColor: COULEURS.carte,
    color: COULEURS.texte,
    fontSize: 16,
  },
  puces: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  puce: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: COULEURS.accent,
    borderRadius: 999,
  },
  puceActive: {
    backgroundColor: COULEURS.accent,
  },
  puceTexte: {
    color: COULEURS.primaire,
    fontSize: 13,
  },
  bouton: {
    alignItems: "center",
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: COULEURS.primaire,
  },
  boutonInactif: {
    opacity: 0.4,
  },
  enfonce: {
    opacity: 0.7,
  },
  boutonTexte: {
    color: COULEURS.carte,
    fontSize: 16,
    fontWeight: "600",
  },
});
