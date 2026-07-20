import React from 'react';
import { StyleSheet, Text, View, Alert, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';
import { useSurveys } from '../context/SurveyContext';

export default function SettingsScreen() {
  const { resetCurrentSurvey } = useSurveys();

  // Action: Clear all current draft details
  const handleResetDraft = () => {
    Alert.alert(
      "Reset Active Draft",
      "Are you sure you want to clear the active survey form and discard all attached photos/coordinates/contacts?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Reset Form", 
          style: "destructive", 
          onPress: () => {
            resetCurrentSurvey();
            Alert.alert("Success", "Draft survey has been reset.");
          } 
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Settings Header */}
      <View style={styles.settingsHeader}>
        <Ionicons name="cog-outline" size={40} color="#2563EB" />
        <Text style={styles.title}>Application Settings</Text>
        <Text style={styles.subtitle}>Configure app preferences and inspect developer metadata.</Text>
      </View>

      {/* Developer Card */}
      <Text style={styles.sectionTitle}>Developer Info</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Ionicons name="person" size={20} color="#64748B" style={styles.icon} />
          <View>
            <Text style={styles.label}>Developer</Text>
            <Text style={styles.value}>Ankit Kumar</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Ionicons name="card" size={20} color="#64748B" style={styles.icon} />
          <View>
            <Text style={styles.label}>Student Roll Number</Text>
            <Text style={styles.value}>2026CS88</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Ionicons name="school" size={20} color="#64748B" style={styles.icon} />
          <View>
            <Text style={styles.label}>Subject</Text>
            <Text style={styles.value}>React Native Mini Project</Text>
          </View>
        </View>
      </View>

      {/* App details Card */}
      <Text style={styles.sectionTitle}>About Application</Text>
      <View style={styles.card}>
        <View style={styles.row}>
          <Ionicons name="information-circle" size={20} color="#64748B" style={styles.icon} />
          <View>
            <Text style={styles.label}>App Name</Text>
            <Text style={styles.value}>Smart Field Survey & Inspection</Text>
          </View>
        </View>

        <View style={styles.divider} />

        <View style={styles.row}>
          <Ionicons name="git-branch" size={20} color="#64748B" style={styles.icon} />
          <View>
            <Text style={styles.label}>Version</Text>
            <Text style={styles.value}>1.0.0 (Expo SDK 54)</Text>
          </View>
        </View>
      </View>

      {/* Management Actions */}
      <Text style={styles.sectionTitle}>Danger Zone</Text>
      <View style={styles.card}>
        <Text style={styles.warningText}>
          Resetting the active draft will empty the site details form, clear the GPS coordinates cache, and erase representative contacts/inspections photos.
        </Text>
        <PrimaryButton
          title="Reset Active Draft Form"
          onPress={handleResetDraft}
          type="danger"
          style={styles.dangerBtn}
        />
      </View>

      <PrimaryButton
        title="Return to Dashboard"
        onPress={() => router.navigate('/(tabs)')}
        type="primary"
        style={styles.backBtn}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  settingsHeader: {
    alignItems: 'center',
    marginBottom: 24,
    paddingTop: 10,
  },
  title: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 10,
  },
  subtitle: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 4,
    paddingHorizontal: 20,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#475569',
    marginBottom: 10,
    marginTop: 14,
    letterSpacing: 0.5,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 3,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 4,
  },
  icon: {
    marginRight: 14,
  },
  label: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 15,
    color: '#1E293B',
    fontWeight: '600',
    marginTop: 2,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 12,
  },
  warningText: {
    color: '#64748B',
    fontSize: 13,
    lineHeight: 18,
    marginBottom: 14,
  },
  dangerBtn: {
    marginVertical: 0,
  },
  backBtn: {
    marginTop: 10,
  },
});
