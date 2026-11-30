import { COULEURS } from "@/styles/couleurs";
import { Pressable, StyleSheet, Text, View } from "react-native";

type TacheCardProps = {
  titre: string;
  categorie: string;
  terminee: boolean;
  onPress?: () => void; // appui sur la carte (ouvrir le détail)
  onBasculer?: () => void; // appui sur le statut (terminée / à faire)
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
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [styles.carte, pressed && styles.enfonce]}
    >
      <View style={styles.ligne}>
        <Text style={[styles.titre, terminee && styles.titreTermine]} numberOfLines={2}>
          {titre}
        </Text>
        <View style={styles.badge}>
          <Text style={styles.badgeTexte}>{categorie}</Text>
        </View>
      </View>

      <View style={styles.ligne}>
        <Pressable onPress={onBasculer} hitSlop={8}>
          <Text style={[styles.statut, { color: terminee ? COULEURS.succes : COULEURS.muted }]}>
            {terminee ? "✓ Terminée" : "○ À faire"}
          </Text>
        </Pressable>
        {onSupprimer && (
          <Pressable onPress={onSupprimer} hitSlop={8}>
            <Text style={styles.supprimer}>Supprimer</Text>
          </Pressable>
        )}
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  carte: {
    gap: 8,
    padding: 16,
    backgroundColor: COULEURS.carte,
    borderRadius: 12,
  },
  enfonce: {
    opacity: 0.7,
  },
  ligne: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  titre: {
    flexShrink: 1,
    color: COULEURS.texte,
    fontSize: 16,
    fontWeight: "bold",
  },
  titreTermine: {
    color: COULEURS.muted,
  },
  badge: {
    backgroundColor: COULEURS.accent,
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  badgeTexte: {
    color: COULEURS.primaire,
    fontSize: 12,
    fontWeight: "600",
  },
  statut: {
    fontSize: 14,
  },
  supprimer: {
    color: COULEURS.danger,
    fontSize: 14,
  },
});
