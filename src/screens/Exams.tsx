
import React from 'react';
import { View, Text, ScrollView, Pressable, StyleSheet } from 'react-native';
import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

const exams = [
  { date: '02', month: 'ЖЕЛТОҚСАН', subject: 'Деректер қоры', time: '09:00', room: '305 аудитория' },
  { date: '05', month: 'ЖЕЛТОҚСАН', subject: 'Бағдарламалау', time: '11:00', room: '212 аудитория' },
  { date: '09', month: 'ЖЕЛТОҚСАН', subject: 'Математика', time: '10:00', room: '108 аудитория' },
  { date: '12', month: 'ЖЕЛТОҚСАН', subject: 'Ағылшын тілі', time: '13:00', room: '201 аудитория' },
];

export default function Exams({ onBack }: { onBack: () => void }) {
  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>
        <Text style={styles.title}>Емтихан кестесі</Text>
      </View>

      <View style={styles.banner}>
        <Feather name="award" size={32} color="#FFF" />
        <Text style={styles.bannerTitle}>Емтихан кезеңі</Text>
        <Text style={styles.bannerText}>Емтихандарға алдын ала дайындалыңыз!</Text>
      </View>

      <Text style={styles.heading}>Алдағы емтихандар</Text>

      {exams.map((exam, index) => (
        <View style={styles.card} key={index}>
          <View style={styles.dateBox}>
            <Text style={styles.day}>{exam.date}</Text>
            <Text style={styles.month}>{exam.month}</Text>
          </View>

          <View style={{ flex: 1 }}>
            <Text style={styles.subject}>{exam.subject}</Text>
            <View style={styles.detail}>
              <Feather name="clock" size={13} color="#888" />
              <Text style={styles.info}>{exam.time}</Text>
            </View>
            <View style={styles.detail}>
              <Feather name="map-pin" size={13} color="#888" />
              <Text style={styles.info}>{exam.room}</Text>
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
  banner: { backgroundColor: PURPLE, padding: 22, borderRadius: 20, marginBottom: 25 },
  bannerTitle: { color: '#FFF', fontSize: 21, fontWeight: '700', marginTop: 13 },
  bannerText: { color: '#F3E5EF', marginTop: 7 },
  heading: { fontSize: 18, fontWeight: '700', color: '#222', marginBottom: 15 },
  card: { backgroundColor: '#FFF', padding: 15, borderRadius: 16, marginBottom: 13, flexDirection: 'row', alignItems: 'center', gap: 14 },
  dateBox: { backgroundColor: '#F5EAF2', width: 62, height: 68, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  day: { color: PURPLE, fontSize: 25, fontWeight: '700' },
  month: { color: PURPLE, fontSize: 8, fontWeight: '700' },
  subject: { color: '#222', fontSize: 15, fontWeight: '700', marginBottom: 7 },
  detail: { flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 4 },
  info: { color: '#888', fontSize: 12 },
});
