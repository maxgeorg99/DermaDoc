import { router } from 'expo-router';
import { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { BrandColors, MaxContentWidth, Radius, Spacing } from '@/constants/theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}>
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.contentOuter}
          keyboardShouldPersistTaps="handled">
          <View style={styles.inner}>
            {/* Back + brand */}
            <View style={styles.topRow}>
              <Pressable onPress={() => router.back()} style={styles.backButton}>
                <Text style={styles.backLabel}>← Back</Text>
              </Pressable>
            </View>

            <View style={styles.header}>
              <Text style={styles.brandName}>DermaDoc</Text>
              <Text style={styles.headline}>Welcome{'\n'}back.</Text>
              <Text style={styles.subtext}>
                Sign in to access your skin health dashboard and results.
              </Text>
            </View>

            {/* Form card */}
            <View style={styles.formCard}>
              <Input
                label="Email"
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                keyboardType="email-address"
                textContentType="emailAddress"
                autoComplete="email"
              />
              <Input
                label="Password"
                value={password}
                onChangeText={setPassword}
                placeholder="Your password"
                secureTextEntry
                textContentType="password"
                autoComplete="password"
              />

              <Button variant="primary" fullWidth onPress={() => router.replace('/home')}>
                Sign in
              </Button>

              <Pressable style={styles.forgotLink} onPress={() => {}}>
                <Text style={styles.forgotText}>Forgot password?</Text>
              </Pressable>
            </View>

            {/* Sign up link */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Don't have an account?</Text>
              <Pressable onPress={() => router.replace('/signup')}>
                <Text style={styles.footerLink}>Sign up</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: BrandColors.canvasSoft,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  contentOuter: {
    flexGrow: 1,
    flexDirection: 'row',
    justifyContent: 'center',
  },
  inner: {
    flex: 1,
    maxWidth: MaxContentWidth,
    width: '100%',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.xl2,
    gap: Spacing.xl,
  },
  topRow: {
    paddingTop: Spacing.md,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: Spacing.xs,
  },
  backLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: BrandColors.mute,
  },
  header: {
    gap: Spacing.md,
  },
  brandName: {
    fontSize: 13,
    fontWeight: '600',
    color: BrandColors.mute,
    letterSpacing: 0.3,
  },
  headline: {
    fontSize: 48,
    fontWeight: '900',
    lineHeight: 46,
    color: BrandColors.ink,
    letterSpacing: -1.5,
  },
  subtext: {
    fontSize: 16,
    lineHeight: 24,
    color: BrandColors.body,
  },
  formCard: {
    backgroundColor: BrandColors.canvas,
    borderRadius: Radius.xl,
    padding: Spacing.xl,
    gap: Spacing.lg,
  },
  forgotLink: {
    alignSelf: 'center',
    paddingVertical: Spacing.xs,
  },
  forgotText: {
    fontSize: 14,
    fontWeight: '600',
    color: BrandColors.mute,
  },
  footer: {
    flexDirection: 'row',
    gap: Spacing.xs,
    justifyContent: 'center',
    alignItems: 'center',
  },
  footerText: {
    fontSize: 14,
    color: BrandColors.body,
  },
  footerLink: {
    fontSize: 14,
    fontWeight: '700',
    color: BrandColors.ink,
  },
});
