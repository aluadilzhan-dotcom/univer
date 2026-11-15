
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

const courses = [
  { name: 'Бағдарламалау', teacher: 'Александр Петров', credits: 5, progress: 80 },
  { name: 'Деректер қоры', teacher: 'Елена Иванова', credits: 5, progress: 65 },
  { name: 'Ағылшын тілі', teacher: 'Анна Смирнова', credits: 4, progress: 90 },
  { name: 'Математика', teacher: 'Сергей Ким', credits: 5, progress: 70 },
];

export default function Courses({ onBack }: { onBack: () => void }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>
        <Text style={styles.title}>Менің пәндерім</Text>
      </View>

      <View style={styles.summary}>
        <Text style={styles.summaryNumber}>{courses.length}</Text>
        <Text style={styles.summaryText}>Белсенді пәндер саны</Text>
      </View>

      {courses.map((course, index) => (
        <View style={styles.card} key={index}>
          <View style={styles.row}>
            <View style={styles.icon}>
              <Feather name="book-open" size={22} color={PURPLE} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{course.name}</Text>
              <Text style={styles.teacher}>Оқытушы: {course.teacher}</Text>
            </View>
          </View>

          <View style={styles.bottom}>
            <Text style={styles.credits}>{course.credits} кредит</Text>
            <Text style={styles.progress}>{course.progress}%</Text>
          </View>

          <View style={styles.progressBg}>
            <View style={[styles.progressFill, { width: `${course.progress}%` }]} />
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FA', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 15, marginTop: 35, marginBottom: 25 },
  title: { fontSize: 22, fontWeight: '700', color: '#222' },
  summary: { backgroundColor: PURPLE, padding: 22, borderRadius: 18, marginBottom: 22 },
  summaryNumber: { fontSize: 32, fontWeight: '700', color: '#FFF' },
  summaryText: { color: '#F5EAF2', marginTop: 5 },
  card: { backgroundColor: '#FFF', padding: 17, borderRadius: 17, marginBottom: 14 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 13 },
  icon: { width: 45, height: 45, borderRadius: 13, backgroundColor: '#F5EAF2', alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 16, fontWeight: '700', color: '#222' },
  teacher: { fontSize: 12, color: '#888', marginTop: 5 },
  bottom: { flexDirection: 'row', justifyContent: 'space-between', marginTop: 18 },
  credits: { color: '#888', fontSize: 13 },
  progress: { color: PURPLE, fontWeight: '700' },
  progressBg: { height: 7, backgroundColor: '#EEE', borderRadius: 10, marginTop: 9, overflow: 'hidden' },
  progressFill: { height: 7, backgroundColor: PURPLE, borderRadius: 10 },
});
