import React from 'react';
import { View, Text, Pressable, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

/**
 * Reusable SurveyCard component to display survey previews in history
 * 
 * Props:
 * - survey (object): The survey details
 * - onPress (function): Callback when card is pressed
 * - onDelete (function): Callback when delete button is pressed
 */
export default function SurveyCard({ survey, onPress, onDelete }) {
  const { siteName, clientName, priority, date, photoUri, location, contact } = survey;

  // Determine color matching the priority
  const getPriorityColor = () => {
    switch (priority) {
      case 'High':
        return '#EF4444'; // Red
      case 'Medium':
        return '#F59E0B'; // Orange
      case 'Low':
      default:
        return '#10B981'; // Green
    }
  };

  return (
    <Pressable style={styles.card} onPress={onPress}>
      {/* Priority Color indicator strip on the left */}
      <View style={[styles.indicator, { backgroundColor: getPriorityColor() }]} />

      <View style={styles.content}>
        <View style={styles.header}>
          <Text style={styles.siteName} numberOfLines={1}>
            {siteName}
          </Text>
          <View style={[styles.badge, { backgroundColor: getPriorityColor() + '20' }]}>
            <Text style={[styles.badgeText, { color: getPriorityColor() }]}>
              {priority}
            </Text>
          </View>
        </View>

        <Text style={styles.clientName} numberOfLines={1}>
          Client: {clientName}
        </Text>

        <View style={styles.footer}>
          <Text style={styles.date}>
            <Ionicons name="calendar-outline" size={14} color="#64748B" /> {date}
          </Text>

          {/* Icon indicators for attached resources */}
          <View style={styles.iconsRow}>
            {photoUri && (
              <Ionicons name="camera" size={16} color="#3B82F6" style={styles.iconIndicator} />
            )}
            {location && (
              <Ionicons name="location" size={16} color="#10B981" style={styles.iconIndicator} />
            )}
            {contact && (
              <Ionicons name="person" size={16} color="#8B5CF6" style={styles.iconIndicator} />
            )}
          </View>
        </View>
      </View>

      <Pressable style={styles.deleteButton} onPress={onDelete}>
        <Ionicons name="trash-outline" size={20} color="#EF4444" />
      </Pressable>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    marginVertical: 6,
    marginHorizontal: 16,
    flexDirection: 'row',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
    overflow: 'hidden',
  },
  indicator: {
    width: 6,
    height: '100%',
  },
  content: {
    flex: 1,
    padding: 16,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
  },
  siteName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
    flex: 1,
    marginRight: 8,
  },
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 6,
  },
  badgeText: {
    fontSize: 12,
    fontWeight: '600',
  },
  clientName: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 10,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  date: {
    fontSize: 13,
    color: '#64748B',
  },
  iconsRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconIndicator: {
    marginLeft: 6,
  },
  deleteButton: {
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 16,
    borderLeftWidth: 1,
    borderLeftColor: '#F1F5F9',
  },
});
