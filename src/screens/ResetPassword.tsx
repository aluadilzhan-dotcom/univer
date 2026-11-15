import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Feather } from '@expo/vector-icons';
import { AuthHeader, Field, FormMessage, PrimaryButton } from '../components/Ui';
import { useUser } from '../context/UserContext';
import { colors, TOP_PADDING } from '../theme';

type Props = {
  onBack: () => void; // "Кіру" бетіне оралу
};

export default function ResetPassword({ onBack }: Props) {
  const { resetPassword } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = () => {
    if (!/\S+@\S+\.\S+/.test(email.trim())) return setError('Email дұрыс емес');
    if (password.length < 6) return setError('Жаңа құпиясөз кемінде 6 таңба болуы керек');
    if (password !== confirm) return setError('Құпиясөздер сәйкес келмейді');

    const err = resetPassword(email, password);
    if (err) return setError(err);
    setDone(true);
  };

  const clear = (setter: (t: string) => void) => (t: string) => {
    setter(t);
    setError('');
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: colors.bg }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Pressable onPress={onBack} style={styles.back} hitSlop={10}>
          <Feather name="arrow-left" size={22} color={colors.navy} />
        </Pressable>

        <AuthHeader
          title="Құпиясөзді қалпына келтіру"
          subtitle="Тіркелген email-ді және жаңа құпиясөзді енгізіңіз"
        />

        {done ? (
          <>
            <FormMessage text="Құпиясөз сәтті өзгертілді!" kind="success" />
            <PrimaryButton label="Кіруге оралу" onPress={onBack} />
          </>
        ) : (
          <>
            <Field
              label="Email"
              icon="mail"
              value={email}
              onChangeText={clear(setEmail)}
              placeholder="student@mail.com"
              keyboardType="email-address"
            />
            <Field
              label="Жаңа құпиясөз"
              icon="lock"
              value={password}
              onChangeText={clear(setPassword)}
              placeholder="Кемінде 6 таңба"
              secure
            />
            <Field
              label="Құпиясөзді қайталаңыз"
              icon="lock"
              value={confirm}
              onChangeText={clear(setConfirm)}
              placeholder="••••••••"
              secure
            />
            <FormMessage text={error} kind="error" />
            <PrimaryButton label="Өзгерту" onPress={submit} />
            <View style={{ alignItems: 'center' }}>
              <Pressable onPress={onBack}>
                <Text style={styles.link}>Кіру бетіне оралу</Text>
              </Pressable>
            </View>
          </>
        )}
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: TOP_PADDING, paddingHorizontal: 24, paddingBottom: 40, gap: 18 },
  back: {
    width: 44, height: 44, borderRadius: 14, backgroundColor: colors.card,
    borderWidth: 1, borderColor: colors.border, alignItems: 'center', justifyContent: 'center',
  },
  link: { fontSize: 14, fontWeight: '600', color: colors.primary },
});
