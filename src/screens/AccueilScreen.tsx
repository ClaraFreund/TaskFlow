import TacheCard from "@/components/TacheCard";
import { useTaches } from "@/context/TachesContext";
import { COULEURS } from "@/styles/couleurs";
import { router } from "expo-router";
import { FlatList, Pressable, StyleSheet, Text, View } from "react-native";

export default function AccueilScreen() {
  const { taches, basculerTache, supprimerTache } = useTaches();
  const nbTerminees = taches.filter((t) => t.terminee).length;

  return (
    <FlatList
      style={styles.liste}
      contentContainerStyle={styles.contenu}
      data={taches}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <TacheCard
          titre={item.titre}
          categorie={item.categorie}
          terminee={item.terminee}
          onPress={() =>
            router.push({
              pathname: "/detail/[id]",
              params: { id: item.id, titre: item.titre },
            })
          }
          onBasculer={() => basculerTache(item.id)}
          onSupprimer={() => supprimerTache(item.id)}
        />
      )}
      ListHeaderComponent={
        <View style={styles.entete}>
          <Text style={styles.sousTitre}>
            {nbTerminees} terminée{nbTerminees > 1 ? "s" : ""} sur {taches.length}
          </Text>
          <Pressable
            onPress={() => router.push("/ajouter")}
            style={({ pressed }) => [styles.bouton, pressed && styles.enfonce]}
          >
            <Text style={styles.boutonTexte}>+ Nouvelle tâche</Text>
          </Pressable>
        </View>
      }
      ListEmptyComponent={
        <Text style={styles.vide}>Aucune tâche pour le moment. Ajoutez-en une !</Text>
      }
    />
  );
}

const styles = StyleSheet.create({
  liste: {
    flex: 1,
    backgroundColor: COULEURS.fond,
  },
  contenu: {
    gap: 12,
    padding: 16,
  },
  entete: {
    gap: 12,
    marginBottom: 4,
  },
  sousTitre: {
    color: COULEURS.muted,
    fontSize: 14,
  },
  bouton: {
    alignItems: "center",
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
  vide: {
    marginTop: 32,
    textAlign: "center",
    color: COULEURS.muted,
    fontSize: 15,
  },
});
