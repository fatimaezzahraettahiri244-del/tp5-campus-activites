import { Link } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import type { Activite } from '../data/activites';

type Props = { activite: Activite };

export function CarteActivite({ activite }: Props) {
  const restantes = activite.capacite - activite.inscrits;
  const estComplete = restantes === 0;

  return (
    <Link href={{ pathname: '/activites/[id]', params: { id: activite.id } }} asChild>
      <Pressable style={styles.carte}>
        <View style={styles.entete}>
          <Text style={styles.titre} numberOfLines={2}>
            {activite.titre}
          </Text>
          <Text style={styles.categorie} numberOfLines={1}>
            {activite.categorie}
          </Text>
        </View>

        <View style={styles.pied}>
          <Text style={[styles.statut, estComplete ? styles.complet : styles.disponible]}>
            {estComplete ? 'Complet' : `${restantes} places libres`}
          </Text>
          <Text style={styles.action}>Détails →</Text>
        </View>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: '#F2F7FD',
    padding: 16,
    marginBottom: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BED1EB',
  },
  entete: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 8,
  },
  titre: {
    flex: 1,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#002350',
  },
  categorie: {
    fontSize: 13,
    fontWeight: '600',
    color: '#003796',
    backgroundColor: '#DCE8F8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
    textTransform: 'capitalize',
    flexShrink: 0,
  },
  pied: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
  },
  statut: {
    fontSize: 15,
    fontWeight: '600',
  },
  disponible: {
    color: '#156534',
  },
  complet: {
    color: '#B42318',
  },
  action: {
    fontSize: 14,
    color: '#003796',
    fontWeight: 'bold',
  },
});