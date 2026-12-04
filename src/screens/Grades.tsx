import React from 'react';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, TOP_PADDING } from '../theme';
import { useUser } from '../context/UserContext';

function verdict(gpa: number) {
  if (gpa >= 3.5) return 'Өте жақсы нәтиже';
  if (gpa >= 3.0) return 'Жақсы нәтиже';
  if (gpa >= 2.0) return 'Орташа нәтиже';
  return 'Нәтижені жақсарту керек';
}

export default function Grades() {
  const { user } = useUser();
  if (!user) return null;

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View>
        <Text style={styles.sub}>Ағымдағы семестр · {user.grades.length} пән</Text>
        <Text style={styles.title}>Бағалар</Text>
      </View>

      <View style={styles.hero}>
        <View style={styles.ring}>
          <View style={styles.ringInner}>
            <Text style={styles.gpa}>{user.gpa.toFixed(2)}</Text>
            <Text style={styles.gpaSub}>GPA / 4.0</Text>
          </View>
        </View>
        <View style={{ flex: 1, gap: 6 }}>
          <Text style={styles.heroTitle}>{verdict(user.gpa)}</Text>
          <Text style={styles.heroText}>
            Барлығы {user.credits} кредит бойынша орташа балл
          </Text>
        </View>
      </View>

      <Text style={styles.section}>Пәндер</Text>

      <View style={{ gap: 12 }}>
        {user.grades.map((s) => {
          const low = s.score < 75;
          return (
            <View key={s.name} style={styles.card}>
              <View style={{ flex: 1, gap: 4 }}>
                <Text style={styles.subject}>{s.name}</Text>
                <Text style={styles.meta}>{s.credits} кредит</Text>
              </View>
              <View
                style={[
                  styles.score,
                  { backgroundColor: low ? colors.warnTint : colors.tint },
                ]}
              >
                <Text
                  style={[styles.scoreText, { color: low ? colors.warnInk : colors.primary }]}
                >
                  {s.score}
                </Text>
              </View>
            </View>
          );
        })}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.bg },
  content: { paddingTop: TOP_PADDING, paddingHorizontal: 20, paddingBottom: 110, gap: 20 },
  sub: { fontSize: 13, color: colors.muted },
  title: { fontSize: 26, fontWeight: '700', color: colors.ink },

  hero: {
    flexDirection: 'row', alignItems: 'center', gap: 20,
    backgroundColor: colors.navy, borderRadius: 24, padding: 20,
  },
  ring: {
    width: 92, height: 92, borderRadius: 46, borderWidth: 6, borderColor: colors.accent,
    alignItems: 'center', justifyContent: 'center',
  },
  ringInner: { alignItems: 'center' },
  gpa: { fontSize: 22, fontWeight: '700', color: '#fff' },
  gpaSub: { fontSize: 10, color: '#fff', opacity: 0.8 },
  heroTitle: { fontSize: 16, fontWeight: '700', color: '#fff' },
  heroText: { fontSize: 13, color: '#fff', opacity: 0.85, lineHeight: 18 },

  section: { fontSize: 17, fontWeight: '700', color: colors.ink },
  card: {
    flexDirection: 'row', alignItems: 'center', gap: 14, backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.border, borderRadius: 20,
    paddingVertical: 14, paddingHorizontal: 16,
  },
  subject: { fontSize: 14, fontWeight: '600', color: colors.ink },
  meta: { fontSize: 12, color: colors.muted },
  score: { width: 48, height: 48, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  scoreText: { fontSize: 17, fontWeight: '700' },
});
