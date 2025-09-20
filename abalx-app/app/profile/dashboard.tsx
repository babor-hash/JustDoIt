import { View, Text, StyleSheet, Button } from 'react-native';
import { Link } from 'expo-router';

export default function DashboardScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>My Dashboard</Text>
      <Text style={styles.body}>Orders, listings, and account details will appear here.</Text>
      <Link href="/vendor/register" asChild>
        <Button title="Become a Vendor" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  body: { color: '#475569' },
});

