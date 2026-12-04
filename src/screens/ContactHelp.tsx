
import React, { useState } from 'react';
import {
  View, Text, ScrollView, Pressable, StyleSheet, TextInput, Alert
} from 'react-native';
import { Feather } from '@expo/vector-icons';

const PURPLE = '#8B2072';

export default function ContactHelp({ onBack }: { onBack: () => void }) {
  const [message, setMessage] = useState('');

  const sendMessage = () => {
    if (!message.trim()) {
      Alert.alert('Назар аударыңыз', 'Алдымен хабарламаңызды жазыңыз.');
      return;
    }

    Alert.alert(
      'Хабарлама дайын',
      'Бұл демонстрациялық нұсқа. Хабарлама серверге жіберілген жоқ.'
    );
    setMessage('');
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Pressable onPress={onBack}>
          <Feather name="arrow-left" size={24} color="#222" />
        </Pressable>
        <Text style={styles.title}>Байланыс және көмек</Text>
      </View>

      <View style={styles.banner}>
        <Feather name="help-circle" size={34} color="#FFF" />
        <Text style={styles.bannerTitle}>Сізге көмектесуге дайынбыз!</Text>
        <Text style={styles.bannerText}>
          Сұрақтарыңыз бен ұсыныстарыңызды осы бөлімге жазыңыз.
        </Text>
      </View>

      <Text style={styles.heading}>Байланыс бөлімдері</Text>

      <View style={styles.card}>
        <Feather name="users" size={22} color={PURPLE} />
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>Деканат</Text>
          <Text style={styles.info}>Оқу мәселелері бойынша</Text>
        </View>
      </View>

      <View style={styles.card}>
        <Feather name="book-open" size={22} color={PURPLE} />
        <View style={{ flex: 1 }}>
          <Text style={styles.cardTitle}>Тіркеу бөлімі</Text>
          <Text style={styles.info}>Пәндер мен оқу кестесі бойынша</Text>
        </View>
      </View>

      <Text style={styles.heading}>Бізге хабарлама жіберу</Text>

      <TextInput
        style={styles.message}
        placeholder="Сұрағыңызды немесе ұсынысыңызды жазыңыз..."
        placeholderTextColor="#999"
        multiline
        textAlignVertical="top"
        value={message}
        onChangeText={setMessage}
      />

      <Pressable style={styles.button} onPress={sendMessage}>
        <Feather name="send" size={18} color="#FFF" />
        <Text style={styles.buttonText}>Жіберу</Text>
      </Pressable>

      <Text style={styles.note}>
        Нақты байланыс деректері университет ақпараты қосылған кезде енгізіледі.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8F7FA', padding: 20 },
  header: { flexDirection: 'row', alignItems: 'center', gap: 13, marginTop: 35, marginBottom: 25 },
  title: { fontSize: 21, fontWeight: '700', color: '#222' },
  banner: { backgroundColor: PURPLE, padding: 22, borderRadius: 20, marginBottom: 25 },
  bannerTitle: { color: '#FFF', fontSize: 20, fontWeight: '700', marginTop: 13 },
  bannerText: { color: '#F3E5EF', fontSize: 13, lineHeight: 20, marginTop: 8 },
  heading: { color: '#222', fontSize: 18, fontWeight: '700', marginBottom: 14, marginTop: 5 },
  card: { backgroundColor: '#FFF', padding: 17, borderRadius: 15, marginBottom: 12, flexDirection: 'row', alignItems: 'center', gap: 13 },
  cardTitle: { color: '#222', fontWeight: '700', fontSize: 14 },
  info: { color: '#888', fontSize: 12, marginTop: 5 },
  message: { backgroundColor: '#FFF', borderRadius: 15, minHeight: 130, padding: 15, color: '#222', fontSize: 14 },
  button: { backgroundColor: PURPLE, borderRadius: 14, padding: 16, flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10, marginTop: 15 },
  buttonText: { color: '#FFF', fontWeight: '700', fontSize: 15 },
  note: { color: '#999', fontSize: 11, textAlign: 'center', lineHeight: 17, marginTop: 16, marginBottom: 25 },
});
