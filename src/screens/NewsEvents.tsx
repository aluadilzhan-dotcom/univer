
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

const news = [
  {
    date: '16 қараша 2026',
    category: 'Университет жаңалығы',
    title: 'Жаңа оқу аптасы басталды',
    description: 'Студенттерге сабақ кестесімен алдын ала танысу ұсынылады.',
    icon: 'calendar',
  },
  {
    date: '20 қараша 2026',
    category: 'Іс-шара',
    title: 'Ашық есік күні',
    description: 'Университетте студенттер мен қонақтарға арналған кездесу өтеді.',
    icon: 'users',
  },
  {
    date: '25 қараша 2026',
    category: 'Хабарландыру',
    title: 'Студенттік конференция',
    description: 'Қатысушыларды тіркеу туралы ақпарат.',
    icon: 'award',
  },
];

export default function NewsEvents({ onBack }: { onBack: () => void }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>
        <Text style={styles.title}>Жаңалықтар мен іс-шаралар</Text>
      </View>

      {news.map((item, index) => (
        <View style={styles.card} key={index}>
          <View style={styles.top}>
            <View style={styles.icon}>
              <Feather name={item.icon as any} size={23} color={PURPLE} />
            </View>
            <Text style={styles.category}>{item.category}</Text>
          </View>

          <Text style={styles.date}>{item.date}</Text>
          <Text style={styles.name}>{item.title}</Text>
          <Text style={styles.description}>{item.description}</Text>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FA', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 15, marginTop: 35, marginBottom: 25 },
  title: { fontSize: 20, fontWeight: '700', color: '#222', flex: 1 },
  card: { backgroundColor: '#FFF', padding: 18, borderRadius: 18, marginBottom: 15 },
  top: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  icon: { width: 45, height: 45, backgroundColor: '#F5EAF2', borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  category: { color: PURPLE, fontWeight: '600', fontSize: 13 },
  date: { color: '#999', fontSize: 12, marginTop: 17 },
  name: { color: '#222', fontWeight: '700', fontSize: 17, marginTop: 8 },
  description: { color: '#777', fontSize: 14, lineHeight: 21, marginTop: 8 },
});
