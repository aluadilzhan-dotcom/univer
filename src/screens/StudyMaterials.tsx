
import React, { useState } from 'react';
import {
  View, Text, StyleSheet, ScrollView, Pressable, TextInput, Alert
} from 'react-native';
import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

const materials = [
  { title: 'Бағдарламалау негіздері', type: 'PDF құжат', size: '2.4 MB' },
  { title: 'Деректер қоры — 1-дәріс', type: 'Презентация', size: '4.1 MB' },
  { title: 'Ағылшын тілі', type: 'Оқу материалы', size: '1.8 MB' },
  { title: 'Практикалық жұмыс №1', type: 'PDF құжат', size: '3.2 MB' },
];

export default function StudyMaterials({ onBack }: { onBack: () => void }) {
  const [search, setSearch] = useState('');

  const filtered = materials.filter(item =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>
        <Text style={styles.title}>Оқу материалдары</Text>
      </View>

      <View style={styles.search}>
        <Feather name="search" size={20} color="#888" />
        <TextInput
          placeholder="Материалдарды іздеу..."
          placeholderTextColor="#999"
          value={search}
          onChangeText={setSearch}
          style={styles.input}
        />
      </View>

      <Text style={styles.subtitle}>Менің материалдарым</Text>

      {filtered.map((item, index) => (
        <Pressable
          style={styles.card}
          key={index}
          onPress={() => Alert.alert(item.title, 'Бұл материал әзірге үлгі ретінде көрсетілген.')}
        >
          <View style={styles.fileIcon}>
            <Feather name="file-text" size={24} color={PURPLE} />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{item.title}</Text>
            <Text style={styles.info}>{item.type} · {item.size}</Text>
          </View>
          <Feather name="download" size={21} color={PURPLE} />
        </Pressable>
      ))}

      {filtered.length === 0 && (
        <Text style={styles.empty}>Материал табылмады.</Text>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FA', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 15, marginTop: 35, marginBottom: 25 },
  title: { fontSize: 21, fontWeight: '700', color: '#222' },
  search: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', paddingHorizontal: 14, borderRadius: 14 },
  input: { flex: 1, marginLeft: 10, paddingVertical: 14, color: '#222' },
  subtitle: { fontSize: 18, fontWeight: '700', marginTop: 25, marginBottom: 15, color: '#222' },
  card: { flexDirection: 'row', alignItems: 'center', backgroundColor: '#FFF', padding: 15, borderRadius: 16, marginBottom: 12, gap: 12 },
  fileIcon: { width: 48, height: 48, borderRadius: 13, backgroundColor: '#F5EAF2', alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 14, fontWeight: '600', color: '#222' },
  info: { color: '#888', fontSize: 12, marginTop: 6 },
  empty: { textAlign: 'center', marginTop: 30, color: '#888' },
});
