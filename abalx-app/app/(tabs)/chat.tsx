import { View, Text, StyleSheet, FlatList, TextInput, Button } from 'react-native';
import { useEffect, useState } from 'react';
import { getSocket } from '../../src/features/chat/socket';

export default function ChatScreen() {
  const [messages, setMessages] = useState<{ id: string; text: string }[]>([]);
  const [input, setInput] = useState('');

  useEffect(() => {
    const socket = getSocket();
    socket.connect();
    socket.on('message', (payload: { id: string; text: string }) => {
      setMessages((prev) => [...prev, payload]);
    });
    return () => {
      socket.off('message');
      socket.disconnect();
    };
  }, []);

  const send = () => {
    if (!input.trim()) return;
    const socket = getSocket();
    const payload = { id: Date.now().toString(), text: input.trim() };
    socket.emit('message', payload);
    setMessages((prev) => [...prev, payload]);
    setInput('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Chat</Text>
      <FlatList
        data={messages}
        keyExtractor={(i) => i.id}
        renderItem={({ item }) => <Text style={styles.msg}>{item.text}</Text>}
        contentContainerStyle={{ gap: 8 }}
      />
      <View style={styles.row}>
        <TextInput style={styles.input} value={input} onChangeText={setInput} placeholder="Type a message" />
        <Button title="Send" onPress={send} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, gap: 12 },
  title: { fontSize: 20, fontWeight: '600' },
  body: { marginTop: 8, color: '#475569' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  input: { flex: 1, borderWidth: 1, borderColor: '#cbd5e1', borderRadius: 8, padding: 8 },
  msg: { padding: 8, backgroundColor: '#f1f5f9', borderRadius: 8 },
});

