import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { activites } from '../../data/activites';

export default function Accueil() {
  const totalActivites = activites.length;
  const completes = activites.filter((a) => a.capacite - a.inscrits === 0).length;
  const disponibles = activites.filter((a) => a.capacite - a.inscrits > 0).length;
  const placesRestantes = activites.reduce((somme, a) => somme + (a.capacite - a.inscrits), 0);

  return (
    <View style={styles.page}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.sousTitre}>Programme des activités étudiantes — FSA</Text>

      <View style={styles.carteStats}>
        <Text style={styles.statPrincipale}>
          {totalActivites} activités — {placesRestantes} places restantes
        </Text>
        <Text style={styles.statDetail}>
          • {completes} complète • {disponibles} avec des places disponibles
        </Text>
      </View>

      <View style={styles.actions}>
        <Link href="/activites" asChild>
          <Pressable style={styles.boutonPrimaire}>
            <Text style={styles.boutonPrimaireTexte}>Toutes les activités</Text>
          </Pressable>
        </Link>

        <Link
          href={{ pathname: '/activites', params: { categorie: 'atelier', disponibles: '1' } }}
          asChild
        >
          <Pressable style={styles.boutonSecondaire}>
            <Text style={styles.boutonSecondaireTexte}>Ateliers disponibles</Text>
          </Pressable>
        </Link>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, padding: 24, justifyContent: 'center', gap: 18, backgroundColor: '#fff' },
  titre: { fontSize: 26, fontWeight: 'bold', color: '#002350' },
  sousTitre: { fontSize: 16, color: '#4C5360' },
  carteStats: {
    backgroundColor: '#F2F7FD',
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BED1EB',
    gap: 8,
  },
  statPrincipale: { fontSize: 18, fontWeight: 'bold', color: '#003796' },
  statDetail: { fontSize: 15, color: '#344054' },
  actions: { gap: 12, marginTop: 8 },
  boutonPrimaire: { backgroundColor: '#003796', padding: 15, borderRadius: 12 },
  boutonPrimaireTexte: { color: '#fff', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
  boutonSecondaire: {
    backgroundColor: '#E8F0FE',
    padding: 15,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#003796',
  },
  boutonSecondaireTexte: { color: '#003796', textAlign: 'center', fontWeight: 'bold', fontSize: 16 },
});