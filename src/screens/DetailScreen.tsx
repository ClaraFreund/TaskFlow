import { useTaches } from "@/context/TachesContext";
import { COULEURS } from "@/styles/couleurs";
import { router, Stack, useLocalSearchParams } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

export default function DetailScreen() {
  // id et titre transmis par AccueilScreen via les paramètres de navigation
  const { id, titre } = useLocalSearchParams<{ id: string; titre?: string }>();
  const { taches, basculerTache } = useTaches();
  const tache = taches.find((t) => t.id === id);

  const titreAffiche = titre ?? tache?.titre ?? "Tâche";

  return (
    <View style={styles.ecran}>
      <Stack.Screen options={{ title: titreAffiche }} />

      <Text style={styles.titre}>{titreAffiche}</Text>

      {tache ? (
        <>
          <Text style={styles.info}>Catégorie : {tache.categorie}</Text>
          <Text style={[styles.info, { color: tache.terminee ? COULEURS.succes : COULEURS.muted }]}>
            {tache.terminee ? "✓ Terminée" : "○ À faire"}
          </Text>
          <Pressable
            onPress={() => basculerTache(tache.id)}
            style={({ pressed }) => [styles.bouton, pressed && styles.enfonce]}
          >
            <Text style={styles.boutonTexte}>
              {tache.terminee ? "Marquer à faire" : "Marquer terminée"}
            </Text>
          </Pressable>
        </>
      ) : (
        <Text style={styles.info}>Cette tâche n&apos;existe plus.</Text>
      )}

      <Pressable onPress={() => router.back()} hitSlop={8}>
        <Text style={styles.retour}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  ecran: {
    flex: 1,
    gap: 8,
    padding: 16,
    backgroundColor: COULEURS.fond,
  },
  titre: {
    color: COULEURS.texte,
    fontSize: 22,
    fontWeight: "bold",
  },
  info: {
    color: COULEURS.texte,
    fontSize: 15,
  },
  bouton: {
    alignItems: "center",
    marginTop: 12,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: COULEURS.primaire,
  },
  enfonce: {
    opacity: 0.7,
  },
  boutonTexte: {
    color: COULEURS.carte,
    fontSize: 16,
    fontWeight: "600",
  },
  retour: {
    marginTop: 8,
    textAlign: "center",
    color: COULEURS.muted,
    fontSize: 15,
  },
});
