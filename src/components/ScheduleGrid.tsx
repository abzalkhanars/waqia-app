import React from 'react';
import { View, Pressable, StyleSheet } from 'react-native';
import { AppText } from './AppText';
import { colors, spacing } from '@/theme';
import { ScheduleMatrix } from '@/types';

const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const slotLabels = ['Morning', 'Afternoon', 'Evening'];

type Props = {
  schedule: ScheduleMatrix;
  editable?: boolean;
  onChange?: (schedule: ScheduleMatrix) => void;
};

export const ScheduleGrid: React.FC<Props> = ({ schedule, editable = false, onChange }) => {
  const toggleCell = (slotIndex: number, dayIndex: number) => {
    if (!editable || !onChange) return;
    const slotKey = slotIndex === 0 ? 'morning' : slotIndex === 1 ? 'afternoon' : 'evening';
    const clone = { ...schedule } as ScheduleMatrix;
    clone[slotKey] = [...clone[slotKey]];
    clone[slotKey][dayIndex] = !clone[slotKey][dayIndex];
    onChange(clone);
  };

  const renderRow = (slotKey: keyof ScheduleMatrix, slotIndex: number) => (
    <View key={slotKey} style={styles.row}>
      <AppText weight="bold" style={styles.slotLabel}>
        {slotLabels[slotIndex]}
      </AppText>
      {dayLabels.map((day, idx) => {
        const active = schedule[slotKey][idx];
        return (
          <Pressable
            key={day}
            onPress={() => toggleCell(slotIndex, idx)}
            style={[styles.cell, { backgroundColor: active ? colors.accent : colors.card }]}
          >
            <AppText size="sm" weight="bold" style={{ color: active ? colors.background : colors.textSecondary }}>
              {day}
            </AppText>
          </Pressable>
        );
      })}
    </View>
  );

  return (
    <View>
      <View style={styles.headerRow}>
        <View style={styles.slotLabel} />
        {dayLabels.map((day) => (
          <AppText key={day} size="sm" muted style={styles.dayHeader}>
            {day}
          </AppText>
        ))}
      </View>
      {(['morning', 'afternoon', 'evening'] as (keyof ScheduleMatrix)[]).map((slotKey, idx) => renderRow(slotKey, idx))}
    </View>
  );
};

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    marginBottom: spacing.sm
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: spacing.sm
  },
  slotLabel: {
    width: 90
  },
  dayHeader: {
    width: 45,
    textAlign: 'center'
  },
  cell: {
    width: 45,
    height: 36,
    borderRadius: 10,
    marginHorizontal: spacing.xs,
    alignItems: 'center',
    justifyContent: 'center'
  }
});
