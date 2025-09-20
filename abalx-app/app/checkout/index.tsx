import { View, Text, StyleSheet, Button } from 'react-native';
import { Link } from 'expo-router';

export default function CheckoutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Checkout</Text>
      <Text style={styles.body}>Select delivery speed during checkout.</Text>
      <Link href="/checkout/shipping" asChild>
        <Button title="Choose Delivery Speed" />
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  body: { color: '#475569' },
});

