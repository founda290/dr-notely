import { Pressable, SafeAreaView, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen() {
  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.container}>
        <Text style={styles.eyebrow}>DR NOTELY</Text>
        <Text style={styles.title}>
          Your academic world.{'\n'}
          <Text style={styles.accent}>Intelligently organised.</Text>
        </Text>
        <Text style={styles.body}>
          A calm space to organise courses, understand lectures, and prepare with confidence.
        </Text>
        <Pressable style={styles.button}>
          <Text style={styles.buttonText}>Begin your journey</Text>
        </Pressable>
        <View style={styles.card}>
          <Text style={styles.cardLabel}>TODAY&apos;S RHYTHM</Text>
          <Text style={styles.cardTitle}>One focused session is enough to begin.</Text>
          <Text style={styles.cardMeta}>Offline-ready · Built for students</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#F7F6F0' },
  container: { flex: 1, padding: 28, justifyContent: 'center' },
  eyebrow: {
    color: '#246B52',
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 3,
    marginBottom: 26,
  },
  title: { color: '#183C32', fontSize: 48, lineHeight: 48, fontWeight: '500', letterSpacing: -2 },
  accent: { color: '#246B52' },
  body: { color: '#68756D', fontSize: 17, lineHeight: 26, marginTop: 24, maxWidth: 340 },
  button: {
    backgroundColor: '#183C32',
    borderRadius: 28,
    paddingVertical: 17,
    alignItems: 'center',
    marginTop: 30,
  },
  buttonText: { color: '#F7F6F0', fontSize: 15, fontWeight: '700' },
  card: { backgroundColor: '#DCE7DD', borderRadius: 18, padding: 22, marginTop: 64 },
  cardLabel: { color: '#246B52', fontSize: 10, fontWeight: '800', letterSpacing: 2 },
  cardTitle: { color: '#183C32', fontSize: 22, lineHeight: 25, fontWeight: '500', marginTop: 26 },
  cardMeta: { color: '#53605A', fontSize: 12, marginTop: 22 },
});
