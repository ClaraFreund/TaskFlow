import TacheCard from "@/components/TacheCard";
import { useTaches } from "@/context/TachesContext";
import { COULEURS } from "@/styles/couleurs";
import { router } from "expo-router";
import { Button, FlatList, StyleSheet, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function AccueilScreen() {
  const { taches, basculerTache, supprimerTache } = useTaches();

  return (
    <SafeAreaView style={styles.safeArea} edges={["top"]}>
      <View style={styles.heroSection}>
        <Text style={styles.title}>Bienvenue sur&nbsp;TaskFlow</Text>
        <Text style={styles.subtitle}>Liste de vos tâches en cours</Text>
      </View>
      <Button title="Nouvelle tâche" onPress={() => router.push("/ajouter")} />
      <FlatList
        style={styles.taskList}
        contentContainerStyle={styles.taskListContent}
        showsVerticalScrollIndicator={false}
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
        ListEmptyComponent={<Text style={styles.empty}>Aucune tâche pour le moment.</Text>}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    paddingHorizontal: 20,
    backgroundColor: COULEURS.blanc,
  },
  heroSection: {
    gap: 8,
    paddingTop: 16,
    paddingBottom: 20,
  },
  title: {
    color: COULEURS.texte,
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "600",
  },
  subtitle: {
    color: COULEURS.texte,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: "600",
  },
  taskList: {
    flex: 1,
    marginTop: 12,
  },
  taskListContent: {
    gap: 12,
    paddingBottom: 20,
  },
  empty: {
    color: COULEURS.muted,
    textAlign: "center",
    marginTop: 20,
  },
});
