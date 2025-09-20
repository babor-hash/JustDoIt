import { View, Text, StyleSheet } from 'react-native';
import { WebView } from 'react-native-webview';

export default function SSLCommerzScreen() {
  const initUrl = 'https://sandbox.sslcommerz.com/gwprocess/v4/api.php';
  return (
    <View style={styles.container}>
      <Text style={styles.title}>SSLCommerz Checkout</Text>
      <View style={{ flex: 1, borderRadius: 12, overflow: 'hidden' }}>
        <WebView source={{ uri: initUrl }} startInLoadingState />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
});

