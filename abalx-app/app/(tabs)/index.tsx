import { View, Text, StyleSheet, ScrollView, FlatList } from 'react-native';
import { useQuery } from '@tanstack/react-query';
import { apiClient } from '../../src/lib/api';

type Category = { id: string; name: string };

export default function HomeScreen() {
  const { data } = useQuery({
    queryKey: ['best-selling-categories'],
    queryFn: async () => {
      const res = await apiClient.get<{ data: Category[] }>('/catalog/best-selling-categories');
      return res.data.data ?? [];
    },
    initialData: [
      { id: '1', name: 'Electronics' },
      { id: '2', name: 'Apparel' },
      { id: '3', name: 'Home & Living' },
    ],
  });
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>AbalX</Text>
      <Text style={styles.subtitle}>B2B Multi-vendor Marketplace</Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Best Selling Categories</Text>
        <FlatList
          horizontal
          data={data}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ gap: 12 }}
          renderItem={({ item }) => (
            <View style={styles.chip}>
              <Text style={styles.chipText}>{item.name}</Text>
            </View>
          )}
          showsHorizontalScrollIndicator={false}
        />
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
  },
  subtitle: {
    marginTop: 4,
    color: '#475569',
  },
  card: {
    marginTop: 16,
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f1f5f9',
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 8,
  },
  cardBody: {
    color: '#64748b',
  },
  chip: {
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 999,
    backgroundColor: '#e2e8f0',
  },
  chipText: { fontWeight: '500' },
});

