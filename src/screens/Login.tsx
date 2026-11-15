import React, { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AuthHeader, Field, FormMessage, PrimaryButton } from '../components/Ui';
import { useUser } from '../context/UserContext';
import { colors, TOP_PADDING } from '../theme';

type Props = {
  onGoRegister: () => void;
  onGoReset: () => void;
};

export default function Login({ onGoRegister, onGoReset }: Props) {
  const { login } = useUser();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const submit = () => {
    if (!email.trim() || !password) {
      setError('Email мен құпиясөзді енгізіңіз');
      return;
    }
    const err = login(email, password);
    if (err) setError(err);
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
        <AuthHeader title="Қош келдіңіз!" subtitle="Университет аккаунтыңызға кіріңіз" />

        <Field
          label="Email"
          icon="mail"
          value={email}
          onChangeText={(t) => { setEmail(t); setError(''); }}
          placeholder="student@mail.com"
          keyboardType="email-address"
        />
        <Field
          label="Құпиясөз"
          icon="lock"
          value={password}
          onChangeText={(t) => { setPassword(t); setError(''); }}
          placeholder="••••••••"
          secure
        />

        <Pressable onPress={onGoReset} style={{ alignSelf: 'flex-end' }}>
          <Text style={styles.link}>Құпиясөзді ұмыттыңыз ба?</Text>
        </Pressable>

        <FormMessage text={error} kind="error" />
        <PrimaryButton label="Кіру" onPress={submit} />

        <View style={styles.bottom}>
          <Text style={styles.bottomText}>Аккаунтыңыз жоқ па?</Text>
          <Pressable onPress={onGoRegister}>
            <Text style={styles.link}>Тіркелу</Text>
          </Pressable>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  content: { paddingTop: TOP_PADDING + 24, paddingHorizontal: 24, paddingBottom: 40, gap: 18 },
  link: { fontSize: 14, fontWeight: '600', color: colors.primary },
  bottom: { flexDirection: 'row', justifyContent: 'center', gap: 6, marginTop: 8 },
  bottomText: { fontSize: 14, color: colors.muted },
});
