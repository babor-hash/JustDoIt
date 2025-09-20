import { View, Text, StyleSheet, TextInput, Button, Alert } from 'react-native';
import { useState } from 'react';

export default function VendorRegisterScreen() {
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState('');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Register as Vendor</Text>
      <TextInput placeholder="Company Name" value={companyName} onChangeText={setCompanyName} style={styles.input} />
      <TextInput placeholder="Email" value={email} onChangeText={setEmail} style={styles.input} inputMode="email" />
      <Button title="Submit" onPress={() => Alert.alert('Submitted', 'We will review your application.')} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  input: { borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, padding: 12 },
});

