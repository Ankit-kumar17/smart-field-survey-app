import React from 'react';
import { View, Text, StyleSheet, ScrollView, Image, Alert } from 'react-native';
import { useSurveys } from '../context/SurveyContext';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';

export default function PreviewScreen() {
  // 1. Fetch current draft state and submit handler from SurveyContext
  const { currentSurvey, submitCurrentSurvey } = useSurveys();

  // 2. Extract survey details
  const { siteName, clientName, description, priority, date, photoUri, photoTime, location, contact, notes } = currentSurvey;

  // Action: Submit the survey
  const handleSubmit = () => {
    const result = submitCurrentSurvey();
    
    if (result.success) {
      Alert.alert(
        "Survey Submitted",
        "Your field inspection report has been logged successfully!",
        [
          { 
            text: "View History", 
            onPress: () => router.navigate('/(tabs)/history') 
          },
          {
            text: "Home",
            onPress: () => router.navigate('/(tabs)')
          }
        ]
      );
    } else {
      Alert.alert("Submission Error", result.error || "Failed to submit survey.");
    }
  };

  // Helper for priority color badge
  const getPriorityColor = () => {
    switch (priority) {
      case 'High':
        return '#EF4444';
      case 'Medium':
        return '#F59E0B';
      case 'Low':
      default:
        return '#10B981';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.previewTitle}>Review Survey Details</Text>
      <Text style={styles.previewSubtitle}>Please review the inspection details before submitting to the database.</Text>

      {/* Card 1: Core Site & Client Details */}
      <View style={styles.detailsCard}>
        <View style={styles.detailsHeader}>
          <Text style={styles.siteName}>{siteName || 'N/A'}</Text>
          <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor() + '20' }]}>
            <Text style={[styles.priorityText, { color: getPriorityColor() }]}>{priority || 'Medium'}</Text>
          </View>
        </View>

        <Text style={styles.clientName}>Client: {clientName || 'N/A'}</Text>
        
        <View style={styles.dateRow}>
          <Ionicons name="calendar-outline" size={16} color="#64748B" />
          <Text style={styles.dateText}>Inspection Date: {date || 'N/A'}</Text>
        </View>

        <View style={styles.divider} />
        
        <Text style={styles.descriptionLabel}>DESCRIPTION</Text>
        <Text style={styles.descriptionText}>{description || 'No description provided.'}</Text>
      </View>

      {/* Card 2: Attached Site Photo */}
      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Ionicons name="camera-outline" size={20} color="#EF4444" />
          <Text style={styles.sectionTitle}>Inspection Photo</Text>
        </View>
        {photoUri ? (
          <View style={styles.photoContainer}>
            <Image source={{ uri: photoUri }} style={styles.photoPreview} />
            <View style={styles.photoMeta}>
              <Text style={styles.photoTimeLabel}>Capture Time</Text>
              <Text style={styles.photoTimeVal}>{photoTime}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.emptyAssetRow}>
            <Text style={styles.emptyAssetText}>No photo attached</Text>
            <Ionicons name="warning" size={16} color="#EF4444" />
          </View>
        )}
      </View>

      {/* Card 3: GPS Coordinates */}
      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Ionicons name="location-outline" size={20} color="#10B981" />
          <Text style={styles.sectionTitle}>Geotag Coordinates</Text>
        </View>
        {location ? (
          <View style={styles.locationContainer}>
            <View style={styles.locRow}>
              <Text style={styles.locLabel}>Latitude:</Text>
              <Text style={styles.locVal}>{location.latitude.toFixed(6)}°</Text>
            </View>
            <View style={styles.locRow}>
              <Text style={styles.locLabel}>Longitude:</Text>
              <Text style={styles.locVal}>{location.longitude.toFixed(6)}°</Text>
            </View>
            <View style={styles.locRow}>
              <Text style={styles.locLabel}>GPS Accuracy:</Text>
              <Text style={styles.locVal}>± {location.accuracy.toFixed(1)} meters</Text>
            </View>
          </View>
        ) : (
          <View style={styles.emptyAssetRow}>
            <Text style={styles.emptyAssetText}>No location coordinates attached</Text>
            <Ionicons name="warning" size={16} color="#EF4444" />
          </View>
        )}
      </View>

      {/* Card 4: Site Representative Contact */}
      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Ionicons name="person-outline" size={20} color="#8B5CF6" />
          <Text style={styles.sectionTitle}>Representative Contact</Text>
        </View>
        {contact ? (
          <View style={styles.contactContainer}>
            <View style={styles.contactAvatar}>
              <Text style={styles.contactAvatarText}>
                {contact.name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View>
              <Text style={styles.contactNameText}>{contact.name}</Text>
              <Text style={styles.contactPhoneText}>{contact.number || 'No Number'}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.emptyAssetRow}>
            <Text style={styles.emptyAssetText}>No contact linked</Text>
            <Ionicons name="warning" size={16} color="#EF4444" />
          </View>
        )}
      </View>

      {/* Card 5: Remarks / Notes */}
      <View style={styles.sectionCard}>
        <View style={styles.sectionHeader}>
          <Ionicons name="clipboard-outline" size={20} color="#F59E0B" />
          <Text style={styles.sectionTitle}>Inspection Notes</Text>
        </View>
        {notes ? (
          <Text style={styles.notesText}>{notes}</Text>
        ) : (
          <Text style={styles.emptyAssetText}>No additional notes or remarks attached.</Text>
        )}
      </View>

      {/* Submission Control Buttons */}
      <View style={styles.actionsContainer}>
        <PrimaryButton
          title="Edit Details"
          onPress={() => router.back()}
          type="secondary"
          style={styles.actionBtn}
        />
        <PrimaryButton
          title="Submit Survey"
          onPress={handleSubmit}
          type="success"
          style={styles.actionBtn}
        />
      </View>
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
  previewTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 4,
  },
  previewSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginBottom: 20,
  },
  detailsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
  },
  detailsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: 8,
  },
  siteName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    flex: 1,
    marginRight: 10,
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  priorityText: {
    fontSize: 12,
    fontWeight: '700',
  },
  clientName: {
    fontSize: 14,
    color: '#475569',
    fontWeight: '500',
    marginBottom: 10,
  },
  dateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 15,
  },
  dateText: {
    fontSize: 13,
    color: '#64748B',
    marginLeft: 6,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 14,
  },
  descriptionLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#94A3B8',
    letterSpacing: 1.5,
    marginBottom: 6,
  },
  descriptionText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
  },
  sectionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 4,
    elevation: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#475569',
    marginLeft: 8,
  },
  photoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  photoPreview: {
    width: 75,
    height: 75,
    borderRadius: 10,
    marginRight: 14,
  },
  photoMeta: {
    flex: 1,
  },
  photoTimeLabel: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: 'bold',
  },
  photoTimeVal: {
    fontSize: 13,
    color: '#334155',
    marginTop: 2,
  },
  locationContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 12,
  },
  locRow: {
    flexDirection: 'row',
    marginBottom: 4,
  },
  locLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    width: 100,
  },
  locVal: {
    fontSize: 13,
    color: '#1E293B',
    fontFamily: 'monospace',
  },
  contactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  contactAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3E8FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  contactAvatarText: {
    color: '#8B5CF6',
    fontWeight: 'bold',
    fontSize: 16,
  },
  contactNameText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  contactPhoneText: {
    fontSize: 13,
    color: '#64748B',
  },
  notesText: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 8,
  },
  emptyAssetRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#FEF2F2',
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderRadius: 8,
  },
  emptyAssetText: {
    color: '#EF4444',
    fontSize: 13,
    fontStyle: 'italic',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 15,
  },
  actionBtn: {
    flex: 1,
    marginHorizontal: 5,
  },
});