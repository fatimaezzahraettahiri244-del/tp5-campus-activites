import { useLocalSearchParams, useRouter } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function DetailActivite() {
  const { id } = useLocalSearchParams<{ id?: string }>();
  const router = useRouter();
  const activite = activites.find((element) => element.id === id);

  function revenir() {
    if (router.canGoBack()) router.back();
    else router.replace('/activites');
  }

  if (!activite) {
    return (
      <View style={styles.page}>
        <Text style={styles.titre}>Activité introuvable</Text>
        <Text style={styles.texte}>Identifiant non reconnu : {id ?? 'absent'}</Text>
        <Pressable onPress={revenir} style={styles.bouton}>
          <Text style={styles.boutonTexte}>Retour aux activités</Text>
        </Pressable>
      </View>
    );
  }

  const restantes = activite.capacite - activite.inscrits;
  const estComplete = restantes === 0;

  return (
    <View style={styles.page}>
      <View style={styles.entete}>
        <Text style={styles.titre}>{activite.titre}</Text>
        <Text style={styles.badge}>{activite.categorie}</Text>
      </View>

      <View style={styles.bloc}>
        <Text style={styles.texte}>
          <Text style={styles.label}>Lieu : </Text>
          {activite.lieu}
        </Text>
        <Text style={styles.texte}>
          <Text style={styles.label}>Capacité : </Text>
          {activite.capacite} places
        </Text>
        <Text style={styles.texte}>
          <Text style={styles.label}>Inscrits : </Text>
          {activite.inscrits}
        </Text>
        <Text style={[styles.statut, estComplete ? styles.complet : styles.disponible]}>
          {estComplete ? 'Complet (0 place libre)' : `${restantes} places libres`}
        </Text>
      </View>

      <Text style={styles.description}>{activite.description}</Text>

      <Pressable onPress={revenir} style={styles.bouton}>
        <Text style={styles.boutonTexte}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, gap: 16, backgroundColor: '#fff' },
  entete: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 10 },
  titre: { flex: 1, fontSize: 24, fontWeight: 'bold', color: '#00235C' },
  badge: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#003796',
    backgroundColor: '#DCE8F8',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 8,
    textTransform: 'capitalize',
  },
  bloc: {
    backgroundColor: '#F2F7FD',
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BED1EB',
    gap: 8,
  },
  label: { fontWeight: 'bold', color: '#00235C' },
  texte: { fontSize: 16, color: '#344054' },
  statut: { marginTop: 4, fontSize: 16, fontWeight: 'bold' },
  disponible: { color: '#156534' },
  complet: { color: '#B42318' },
  description: { fontSize: 16, color: '#4C5360', lineHeight: 23 },
  bouton: { padding: 14, borderRadius: 10, marginTop: 12, backgroundColor: '#003796' },
  boutonTexte: { color: '#fff', fontWeight: 'bold', textAlign: 'center', fontSize: 16 },
});