import React from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';

import { EmeraldField, EXPLORE } from '../explore/ExploreUI';
import { radius } from '../../design/radius';
import { spacing } from '../../design/spacing';
import { typography } from '../../design/typography';

/**
 * The dark summary card at the top of Home, in the same style as the sample health history.
 * Every number is real data the person already has; an unknown number is shown as a dash, never a guess.
 */
export type HomeSummaryProps = {
  reports: number | null;
  toCheck: number;
  medicines: number | null;
  onPress: () => void;
};

const dash = (value: number | null) => (value === null ? '–' : String(value));

function Stat({ value, label, testID }: { value: string; label: string; testID: string }) {
  return (
    <View style={styles.stat} accessible accessibilityLabel={`${value} ${label}`} testID={testID}>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}

export function HomeSummary({ reports, toCheck, medicines, onPress }: HomeSummaryProps) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" accessibilityLabel="Your records" testID="home-summary" style={({ pressed }) => [styles.summary, { opacity: pressed ? 0.9 : 1 }]}>
      <EmeraldField id="homeSummary" />
      <Text style={styles.label}>Your health records</Text>
      <View style={styles.stats}>
        <Stat value={dash(reports)} label="Reports" testID="home-summary-reports" />
        <View style={styles.divider} />
        <Stat value={String(toCheck)} label="To check" testID="home-summary-check" />
        <View style={styles.divider} />
        <Stat value={dash(medicines)} label="Medicines" testID="home-summary-medicines" />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  summary: { borderRadius: radius.xl, overflow: 'hidden', padding: spacing.lg, gap: spacing.md, backgroundColor: EXPLORE.field },
  label: { ...typography.labelSmall, color: EXPLORE.gold, letterSpacing: 1.6, textTransform: 'uppercase' },
  stats: { flexDirection: 'row', alignItems: 'center' },
  stat: { flex: 1, alignItems: 'center', gap: 2 },
  statValue: { fontSize: 34, lineHeight: 40, fontWeight: '600', color: EXPLORE.onDark },
  statLabel: { ...typography.labelMedium, color: EXPLORE.onDarkMuted },
  divider: { width: StyleSheet.hairlineWidth, alignSelf: 'stretch', backgroundColor: 'rgba(246, 249, 244, 0.25)' },
});
