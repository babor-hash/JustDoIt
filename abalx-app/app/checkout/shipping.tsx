import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useState } from 'react';

const speeds = [
  { id: 'standard', label: 'Standard (3-5 days)', price: 0 },
  { id: 'express', label: 'Express (1-3 days)', price: 299 },
  { id: 'priority', label: 'Priority (Next day)', price: 599 },
];

export default function ShippingSpeedScreen() {
  const [selected, setSelected] = useState<string>('standard');
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Delivery Speed</Text>
      {speeds.map((s) => (
        <Pressable key={s.id} style={[styles.option, selected === s.id && styles.optionSelected]} onPress={() => setSelected(s.id)}>
          <Text style={styles.optionText}>{s.label}</Text>
          <Text style={styles.optionText}>{s.price === 0 ? 'Free' : `৳${s.price}`}</Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 22, fontWeight: '700' },
  option: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  optionSelected: { borderWidth: 2, borderColor: '#0ea5e9' },
  optionText: { fontWeight: '500' },
});

