import { useTaches } from "@/context/TachesContext";
import { COULEURS } from "@/styles/couleurs";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { Button, StyleSheet, Text, View } from "react-native";

export default function DetailScreen() {
  // id et titre transmis par AccueilScreen via les paramètres de navigation
  const { id, titre } = useLocalSearchParams<{ id: string; titre?: string }>();
  const { taches, basculerTache } = useTaches();
  const tache = taches.find((t) => t.id === id);

  const titreAffiche = titre ?? tache?.titre ?? "Tâche";

  return (
    <View style={styles.container}>
      <Stack.Screen options={{ title: titreAffiche }} />

      <Text style={styles.titre}>{titreAffiche}</Text>

      {tache ? (
        <>
          <Text style={styles.text}>Catégorie : {tache.categorie}</Text>
          <Text style={styles.text}>Statut : {tache.terminee ? "Terminé" : "À faire"}</Text>
          <Button
            title={tache.terminee ? "Marquer à faire" : "Marquer terminée"}
            color={tache.terminee ? COULEURS.muted : COULEURS.accent}
            onPress={() => basculerTache(tache.id)}
          />
        </>
      ) : (
        <Text style={styles.text}>Cette tâche n&apos;existe plus.</Text>
      )}

      <Button title="Retour" onPress={() => router.back()} />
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
  titre: {
    color: COULEURS.texte,
    fontSize: 24,
    fontWeight: "bold",
  },
  text: {
    color: COULEURS.texte,
    fontSize: 16,
  },
});
