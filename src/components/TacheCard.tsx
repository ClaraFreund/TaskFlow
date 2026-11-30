import { COULEURS } from "@/styles/couleurs";
import { Button, Pressable, StyleSheet, Text, View } from "react-native";

type TacheCardProps = {
  titre: string;
  categorie: string;
  terminee: boolean;
  onPress?: () => void; // appui sur la carte (ouvrir le détail)
  onBasculer?: () => void; // bouton terminée / à faire
  onSupprimer?: () => void;
};

// Composant entièrement piloté par ses props : aucun state interne
export default function TacheCard({
  titre,
  categorie,
  terminee,
  onPress,
  onBasculer,
  onSupprimer,
}: TacheCardProps) {
  return (
    <Pressable style={styles.card} onPress={onPress}>
      <View style={styles.header}>
        <Text style={styles.titre}>{titre}</Text>
        <Text style={styles.category}>{categorie}</Text>
      </View>
      <Button
        title={terminee ? "Terminé" : "À faire"}
        color={terminee ? COULEURS.muted : COULEURS.accent}
        onPress={onBasculer}
      />
      {onSupprimer && <Button title="Supprimer la tâche" onPress={onSupprimer} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    gap: 12,
    padding: 16,
    backgroundColor: COULEURS.fond,
    borderRadius: 12,
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  titre: {
    color: COULEURS.texte,
    fontSize: 18,
    fontWeight: "bold",
    flexShrink: 1,
  },
  category: {
    color: COULEURS.muted,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: COULEURS.muted,
    paddingHorizontal: 8,
    fontSize: 14,
  },
});
