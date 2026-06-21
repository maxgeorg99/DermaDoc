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

export default function SignupScreen() {
  const [name, setName] = useState('');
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
              <Text style={styles.headline}>Create{'\n'}account.</Text>
              <Text style={styles.subtext}>
                Join DermaDoc to get expert skin health analysis — private, secure, and fast.
              </Text>
            </View>

            {/* Form card */}
            <View style={styles.formCard}>
              <Input
                label="Full name"
                value={name}
                onChangeText={setName}
                placeholder="Jane Smith"
                textContentType="name"
                autoComplete="name"
                autoCapitalize="words"
                autoCorrect={false}
              />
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
                placeholder="At least 12 characters"
                secureTextEntry
                textContentType="newPassword"
                autoComplete="new-password"
              />

              <Button variant="primary" fullWidth onPress={() => router.replace('/home')}>
                Create account
              </Button>

              <Text style={styles.disclaimer}>
                By creating an account you agree to our Terms of Service and Privacy Policy.
              </Text>
            </View>

            {/* Sign in link */}
            <View style={styles.footer}>
              <Text style={styles.footerText}>Already have an account?</Text>
              <Pressable onPress={() => router.replace('/login')}>
                <Text style={styles.footerLink}>Sign in</Text>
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
  disclaimer: {
    fontSize: 12,
    lineHeight: 18,
    color: BrandColors.mute,
    textAlign: 'center',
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
