import { router } from 'expo-router';
import { ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { BottomTabInset, BrandColors, MaxContentWidth, Spacing } from '@/constants/theme';

// Mock UV index for prototype — replace with real API (OpenMeteo / OpenUV)
const UV_INDEX = 7;
const UV_LOCATION = 'München, DE';
const SUN_MINUTES_TODAY = 45;
const SUN_MINUTES_MAX = 120;
const LAST_SPF_APPLIED_MIN_AGO = 127; // minutes ago

function getUVLevel(uv: number): { label: string; bg: string; text: string; advice: string } {
  if (uv <= 2) return { label: 'Low', bg: BrandColors.primaryPale, text: BrandColors.positiveDeep, advice: 'No protection needed.' };
  if (uv <= 5) return { label: 'Moderate', bg: '#fff9e0', text: BrandColors.warningContent, advice: 'Apply SPF 30+.' };
  if (uv <= 7) return { label: 'High', bg: '#fff0e0', text: '#8a4a00', advice: 'Apply SPF 50+, seek shade.' };
  if (uv <= 10) return { label: 'Very High', bg: '#ffe5e5', text: BrandColors.negativeDeep, advice: 'Avoid midday sun. SPF 50+.' };
  return { label: 'Extreme', bg: '#f5e5ff', text: '#5a0080', advice: 'Stay indoors if possible.' };
}

function formatMinutes(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m > 0 ? `${h}h ${m}min` : `${h}h`;
}

export default function HomeScreen() {
  const { top } = useSafeAreaInsets();
  const uv = getUVLevel(UV_INDEX);
  const spfReapplyDue = LAST_SPF_APPLIED_MIN_AGO >= 120;
  const reapplyIn = Math.max(0, 120 - LAST_SPF_APPLIED_MIN_AGO);
  const exposurePercent = Math.min(1, SUN_MINUTES_TODAY / SUN_MINUTES_MAX);

  return (
    <ScrollView
      style={styles.scrollView}
      contentContainerStyle={styles.contentOuter}
      contentInsetAdjustmentBehavior="never">
      <View style={styles.safeArea}>
        {/* Nav */}
        <View style={[styles.navBar, { paddingTop: top + Spacing.md }]}>
          <Text style={styles.brandName}>DermaDoc</Text>
          <Button variant="secondary" style={styles.navButton} onPress={() => router.push('/login')}>
            Sign in
          </Button>
        </View>

        <View style={styles.content}>
          {/* UV Index card */}
          <Card variant="content" style={[styles.uvCard, { backgroundColor: uv.bg }]}>
            <View style={styles.uvTop}>
              <View>
                <Text style={styles.uvLocation}>{UV_LOCATION}</Text>
                <Text style={styles.uvLabel}>UV Index Today</Text>
              </View>
              <View style={[styles.uvBadge, { backgroundColor: uv.text }]}>
                <Text style={styles.uvBadgeText}>{UV_INDEX}</Text>
              </View>
            </View>
            <View style={styles.uvBottom}>
              <Text style={[styles.uvLevel, { color: uv.text }]}>{uv.label}</Text>
              <Text style={[styles.uvAdvice, { color: uv.text }]}>{uv.advice}</Text>
            </View>
          </Card>

          {/* Sun exposure tracker */}
          <Card variant="content" style={styles.exposureCard}>
            <View style={styles.exposureHeader}>
              <Text style={styles.cardTitle}>Sun Exposure</Text>
              <Text style={styles.exposureTime}>{formatMinutes(SUN_MINUTES_TODAY)}</Text>
            </View>
            <View style={styles.progressTrack}>
              <View style={[styles.progressFill, { width: `${exposurePercent * 100}%` }]} />
            </View>
            <View style={styles.exposureFooter}>
              <Text style={styles.exposureFooterLeft}>Today</Text>
              <Text style={styles.exposureFooterRight}>
                Max {formatMinutes(SUN_MINUTES_MAX)} at UV {UV_INDEX}
              </Text>
            </View>
          </Card>

          {/* Sunscreen reminder */}
          <Card
            variant={spfReapplyDue ? 'content' : 'sage'}
            style={[styles.spfCard, spfReapplyDue && styles.spfCardDue]}>
            <View style={styles.spfRow}>
              <View style={styles.spfInfo}>
                <Text style={[styles.spfTitle, spfReapplyDue && { color: BrandColors.negativeDeep }]}>
                  {spfReapplyDue ? '⚠️  Reapply Sunscreen' : '🧴  Sunscreen'}
                </Text>
                <Text style={styles.spfSub}>
                  {spfReapplyDue
                    ? `Last applied ${formatMinutes(LAST_SPF_APPLIED_MIN_AGO)} ago`
                    : `Reapply in ${formatMinutes(reapplyIn)}`}
                </Text>
              </View>
              <Button
                variant="primary"
                style={styles.spfButton}
                onPress={() => {}}>
                Applied now
              </Button>
            </View>
          </Card>

          {/* Quick actions */}
          <Text style={styles.sectionTitle}>Your Skin</Text>
          <View style={styles.quickRow}>
            <Card variant="dark" style={styles.quickCard} onTouchEnd={() => router.push('/scan')}>
              <Text style={styles.quickCardIcon}>📷</Text>
              <Text style={styles.quickCardTitle}>Dermetrics</Text>
              <Text style={styles.quickCardSub}>Analyse your skin</Text>
            </Card>
            <Card variant="green" style={styles.quickCard} onTouchEnd={() => router.push('/appointments')}>
              <Text style={styles.quickCardIcon}>✨</Text>
              <Text style={styles.quickCardTitle}>Longevity</Text>
              <Text style={styles.quickCardSub}>Your skin score</Text>
            </Card>
          </View>

          {/* Weekly UV forecast mini */}
          <Card variant="sage" style={styles.forecastCard}>
            <Text style={styles.cardTitle}>This Week</Text>
            <View style={styles.forecastRow}>
              {FORECAST.map((day) => (
                <View key={day.day} style={styles.forecastDay}>
                  <Text style={styles.forecastDayLabel}>{day.day}</Text>
                  <View style={[styles.forecastBar, { height: (day.uv / 12) * 40 + 4, backgroundColor: getDayColor(day.uv) }]} />
                  <Text style={styles.forecastUv}>{day.uv}</Text>
                </View>
              ))}
            </View>
          </Card>
        </View>
      </View>
    </ScrollView>
  );
}

const FORECAST = [
  { day: 'Mon', uv: 5 },
  { day: 'Tue', uv: 7 },
  { day: 'Wed', uv: 9 },
  { day: 'Thu', uv: 6 },
  { day: 'Fri', uv: 4 },
  { day: 'Sat', uv: 8 },
  { day: 'Sun', uv: 7 },
];

function getDayColor(uv: number): string {
  if (uv <= 2) return BrandColors.positive;
  if (uv <= 5) return BrandColors.warning;
  if (uv <= 7) return BrandColors.accentOrange;
  if (uv <= 10) return BrandColors.negative;
  return '#a855f7';
}

const styles = StyleSheet.create({
  scrollView: { flex: 1, backgroundColor: BrandColors.canvasSoft },
  contentOuter: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingBottom: BottomTabInset + Spacing.xl,
  },
  safeArea: { flex: 1, maxWidth: MaxContentWidth, width: '100%' },

  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.xl,
    paddingBottom: Spacing.md,
    backgroundColor: BrandColors.canvas,
  },
  brandName: { fontSize: 16, fontWeight: '700', color: BrandColors.ink, letterSpacing: -0.3 },
  navButton: { paddingVertical: Spacing.xs, paddingHorizontal: Spacing.md },

  content: { padding: Spacing.xl, gap: Spacing.md },

  uvCard: { gap: Spacing.md },
  uvTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' },
  uvLocation: { fontSize: 12, fontWeight: '500', color: BrandColors.mute, marginBottom: 2 },
  uvLabel: { fontSize: 16, fontWeight: '700', color: BrandColors.ink },
  uvBadge: {
    width: 52,
    height: 52,
    borderRadius: 26,
    alignItems: 'center',
    justifyContent: 'center',
  },
  uvBadgeText: { fontSize: 22, fontWeight: '900', color: '#fff' },
  uvBottom: { gap: 2 },
  uvLevel: { fontSize: 20, fontWeight: '800', letterSpacing: -0.5 },
  uvAdvice: { fontSize: 13, fontWeight: '400' },

  exposureCard: { gap: Spacing.sm },
  exposureHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'baseline' },
  cardTitle: { fontSize: 15, fontWeight: '700', color: BrandColors.ink },
  exposureTime: { fontSize: 22, fontWeight: '800', color: BrandColors.ink, letterSpacing: -0.5 },
  progressTrack: {
    height: 10,
    backgroundColor: BrandColors.canvasSoft,
    borderRadius: 5,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: BrandColors.accentOrange,
    borderRadius: 5,
  },
  exposureFooter: { flexDirection: 'row', justifyContent: 'space-between' },
  exposureFooterLeft: { fontSize: 12, color: BrandColors.mute },
  exposureFooterRight: { fontSize: 12, color: BrandColors.mute },

  spfCard: { },
  spfCardDue: { backgroundColor: '#fff5f5', borderWidth: 1, borderColor: '#ffd0d0' },
  spfRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: Spacing.md },
  spfInfo: { flex: 1, gap: 2 },
  spfTitle: { fontSize: 14, fontWeight: '700', color: BrandColors.ink },
  spfSub: { fontSize: 12, color: BrandColors.mute },
  spfButton: { paddingVertical: Spacing.xs, paddingHorizontal: Spacing.md },

  sectionTitle: { fontSize: 18, fontWeight: '700', color: BrandColors.ink, letterSpacing: -0.3 },
  quickRow: { flexDirection: 'row', gap: Spacing.md },
  quickCard: { flex: 1, gap: Spacing.sm },
  quickCardIcon: { fontSize: 24 },
  quickCardTitle: { fontSize: 15, fontWeight: '700', color: BrandColors.canvas },
  quickCardSub: { fontSize: 12, color: BrandColors.mute },

  forecastCard: { gap: Spacing.lg },
  forecastRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-end' },
  forecastDay: { alignItems: 'center', gap: 4 },
  forecastDayLabel: { fontSize: 11, color: BrandColors.mute, fontWeight: '500' },
  forecastBar: { width: 20, borderRadius: 4, minHeight: 4 },
  forecastUv: { fontSize: 12, fontWeight: '700', color: BrandColors.ink },
});
