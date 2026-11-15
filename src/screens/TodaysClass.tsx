
import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable } from 'react-native';
import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

const lessons = [
  { time: '09:00 – 10:30', name: 'Деректер қоры', teacher: 'Елена Иванова', room: '305 аудитория' },
  { time: '10:45 – 12:15', name: 'Бағдарламалау', teacher: 'Александр Петров', room: '212 аудитория' },
  { time: '13:00 – 14:30', name: 'Ағылшын тілі', teacher: 'Анна Смирнова', room: '108 аудитория' },
];

export default function TodaysClass({ onBack }: { onBack: () => void }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>
        <Text style={styles.title}>Бүгінгі сабақтар</Text>
      </View>

      <Text style={styles.date}>Бүгінгі сабақ кестесі</Text>

      {lessons.map((lesson, index) => (
        <View style={styles.card} key={index}>
          <Text style={styles.time}>{lesson.time}</Text>
          <View style={styles.row}>
            <View style={styles.icon}>
              <Feather name="book-open" size={23} color={PURPLE} />
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{lesson.name}</Text>
              <Text style={styles.info}>Оқытушы: {lesson.teacher}</Text>
              <Text style={styles.info}>{lesson.room}</Text>
            </View>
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
  date: { fontSize: 16, color: '#777', marginBottom: 15 },
  card: { backgroundColor: '#FFF', padding: 18, borderRadius: 18, marginBottom: 15 },
  time: { color: PURPLE, fontWeight: '700', marginBottom: 15 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 15 },
  icon: { width: 48, height: 48, borderRadius: 14, backgroundColor: '#F5EAF2', alignItems: 'center', justifyContent: 'center' },
  name: { fontSize: 17, fontWeight: '700', color: '#222', marginBottom: 5 },
  info: { color: '#777', fontSize: 13, marginTop: 3 },
});
