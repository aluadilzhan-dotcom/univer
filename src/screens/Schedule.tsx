import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { colors, TOP_PADDING } from '../theme';
import { DAY_FULL, DAY_SHORT, MONTHS, WEEK, toMin, weekdayIndex } from '../Data';

export default function Schedule() {
  const now = new Date();
  const todayIdx = weekdayIndex(now); // 0..6 (6 = жексенбі)
  const nowMin = now.getHours() * 60 + now.getMinutes();

  const [selected, setSelected] = useState(todayIdx === 6 ? 0 : todayIdx);

  // Осы аптаның дүйсенбісі
  const monday = new Date(now);
  monday.setDate(now.getDate() - todayIdx);

  const lessons = WEEK[selected];

  return (
    <ScrollView
      style={styles.screen}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      <View>
        <Text style={styles.month}>
          {MONTHS[now.getMonth()]} {now.getFullYear()}
        </Text>
        <Text style={styles.title}>Сабақ кестесі</Text>
      </View>

      <View style={styles.days}>
        {DAY_SHORT.map((d, i) => {
          const date = new Date(monday);
          date.setDate(monday.getDate() + i);
          const on = i === selected;
          return (
            <Pressable
              key={d}
              onPress={() => setSelected(i)}
              style={[styles.day, on && styles.dayOn]}
            >
              <Text style={[styles.dayName, on && { color: '#fff', opacity: 0.85 }]}>{d}</Text>
              <Text style={[styles.dayNum, on && { color: '#fff' }]}>{date.getDate()}</Text>
            </Pressable>
          );
        })}
      </View>

      <Text style={styles.dayTitle}>
        {DAY_FULL[selected]} · {lessons.length} сабақ
      </Text>

      <View style={{ gap: 12 }}>
        {lessons.map((l) => {
          const current =
            selected === todayIdx && toMin(l.from) <= nowMin && nowMin < toMin(l.to);
          const timeStyle = current ? { color: colors.primary, fontWeight: '600' as const } : null;

          return (
            <View key={l.from + l.title} style={styles.lessonRow}>
              <View style={styles.time}>
                <Text style={[styles.timeText, timeStyle]}>{l.from}</Text>
                <Text style={[styles.timeText, timeStyle]}>{l.to}</Text>
              </View>

              {current ? (
                <View style={[styles.lesson, styles.lessonCurrent]}>
                  <Text style={[styles.lessonTitle, { color: '#fff' }]}>{l.title}</Text>
                  <Text style={[styles.lessonMeta, { color: '#fff', opacity: 0.85 }]}>
                    {l.type} · {l.room}
                  </Text>
                  <View style={styles.nowBadge}>
                    <Text style={styles.nowText}>Қазір жүріп жатыр</Text>
                  </View>
                </View>
              ) : (
                <View
                  style={[
                    styles.lesson,
                    {
                      borderTopWidth: 4,
                      borderTopColor: l.type === 'Дәріс' ? '#8FA3F5' : colors.accent,
                    },
                  ]}
                >
                  <Text style={styles.lessonTitle}>{l.title}</Text>
                  <Text style={styles.lessonMeta}>{l.type} · {l.room}</Text>
                </View>
              )}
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
  month: { fontSize: 13, color: colors.muted },
  title: { fontSize: 26, fontWeight: '700', color: colors.ink },

  days: { flexDirection: 'row', gap: 8 },
  day: {
    flex: 1, alignItems: 'center', gap: 4, paddingVertical: 10, borderRadius: 16,
    backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
  },
  dayOn: { backgroundColor: colors.primary, borderColor: colors.primary },
  dayName: { fontSize: 11, color: colors.muted },
  dayNum: { fontSize: 16, fontWeight: '700', color: colors.ink },
  dayTitle: { fontSize: 15, fontWeight: '600', color: colors.ink },

  lessonRow: { flexDirection: 'row', gap: 12 },
  time: { width: 48, paddingTop: 14 },
  timeText: { fontSize: 12, color: colors.muted },
  lesson: {
    flex: 1, backgroundColor: colors.card, borderWidth: 1, borderColor: colors.border,
    borderRadius: 20, paddingVertical: 14, paddingHorizontal: 16, gap: 6,
  },
  lessonCurrent: { backgroundColor: colors.primary, borderColor: colors.primary },
  lessonTitle: { fontSize: 15, fontWeight: '700', color: colors.ink },
  lessonMeta: { fontSize: 12, color: colors.muted },
  nowBadge: {
    alignSelf: 'flex-start', backgroundColor: colors.accent, borderRadius: 999,
    paddingHorizontal: 10, paddingVertical: 3,
  },
  nowText: { fontSize: 11, fontWeight: '600', color: colors.ink },
});
