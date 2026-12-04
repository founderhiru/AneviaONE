import React from 'react';
import { Pressable, Text, View } from 'react-native';

import { Card } from '../index';
import { useTheme } from '../../design/theme';
import { formatSleep, type AppleHealthWeek } from '../../services/connected/appleHealth';

/**
 * The summary at the top of Home: what is on file, what needs checking, and, when the person has
 * connected Apple Health on this iPhone, a short weekly read. No score. Every number comes from
 * data the person already has; an unknown number is shown as a dash, never a guess.
 */
export type TodayCardProps = {
  reports: number | null;
  toCheck: number;
  medicines: number | null;
  apple: { connected: boolean; week: AppleHealthWeek | null } | null;
  onReports: () => void;
  onMedicines: () => void;
  onAppleHealth: () => void;
};

const dash = (value: string | number | null | undefined) => (value === null || value === undefined ? '–' : String(value));

export function TodayCard({ reports, toCheck, medicines, apple, onReports, onMedicines, onAppleHealth }: TodayCardProps) {
  const theme = useTheme();
  const showApple = !!apple?.connected;
  const week = apple?.week ?? null;

  return (
    <Card testID="home-today">
      <Text style={[theme.typography.headingSmall, { color: theme.colors.textPrimary }]}>Today</Text>

      <View style={{ flexDirection: 'row', gap: theme.spacing.sm, marginTop: theme.spacing.xs }}>
        <Pressable onPress={onReports} accessibilityRole="button" accessibilityLabel={`Reports, ${dash(reports)} on file`} testID="today-reports" style={{ flex: 1 }}>
          <Text style={[theme.typography.bodySmall, { color: theme.colors.textTertiary }]}>Reports</Text>
          <Text style={[theme.typography.headingSmall, { color: theme.colors.textPrimary }]}>{dash(reports)}</Text>
          <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>{toCheck > 0 ? `${toCheck} to check` : 'Nothing to check'}</Text>
        </Pressable>
        <Pressable onPress={onMedicines} accessibilityRole="button" accessibilityLabel={`Medicines, ${dash(medicines)} on your list`} testID="today-medicines" style={{ flex: 1 }}>
          <Text style={[theme.typography.bodySmall, { color: theme.colors.textTertiary }]}>Medicines</Text>
          <Text style={[theme.typography.headingSmall, { color: theme.colors.textPrimary }]}>{dash(medicines)}</Text>
          <Text style={[theme.typography.bodySmall, { color: theme.colors.textSecondary }]}>On your list</Text>
        </Pressable>
      </View>

      {showApple ? (
        <Pressable onPress={onAppleHealth} accessibilityRole="button" accessibilityLabel="Apple Health, this week" testID="today-apple-health" style={{ marginTop: theme.spacing.md, gap: theme.spacing.xs }}>
          <Text style={[theme.typography.bodySmall, { color: theme.colors.textTertiary }]}>Apple Health · this week, on this iPhone</Text>
          <Text style={[theme.typography.bodyMedium, { color: theme.colors.textPrimary }]}>
            {week ? `${dash(week.averageSteps?.toLocaleString('en-IN'))} steps a day · ${dash(formatSleep(week.averageSleepMinutes))} sleep a night` : 'Reading…'}
          </Text>
        </Pressable>
      ) : null}
    </Card>
  );
}
