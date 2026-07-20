import React from 'react';
import { View, Text, TextInput, StyleSheet, ScrollView, Pressable, Alert, Image } from 'react-native';
import { useSurveys } from '../../context/SurveyContext';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../../components/PrimaryButton';

export default function CreateSurveyScreen() {
  const { currentSurvey, updateCurrentSurvey } = useSurveys();

  const handleFieldChange = (field, value) => {
    updateCurrentSurvey({ [field]: value });
  };

  const handlePreview = () => {
    // Validation: Site Name, Client Name, and Description are required
    if (!currentSurvey.siteName?.trim()) {
      Alert.alert('Validation Error', 'Please enter the Site Name.');
      return;
    }
    if (!currentSurvey.clientName?.trim()) {
      Alert.alert('Validation Error', 'Please enter the Client Name.');
      return;
    }
    if (!currentSurvey.description?.trim()) {
      Alert.alert('Validation Error', 'Please enter a description for the survey.');
      return;
    }

    // Navigate to preview screen
    router.push('/preview');
  };

  const priorities = ['Low', 'Medium', 'High'];

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <Text style={styles.formTitle}>Site Details</Text>
      
      {/* Site Name Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Site Name <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Metro Construction Hub"
          placeholderTextColor="#94A3B8"
          value={currentSurvey.siteName || ''}
          onChangeText={(text) => handleFieldChange('siteName', text)}
        />
      </View>

      {/* Client Name Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Client Name <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={styles.input}
          placeholder="e.g. Municipal Corp / Skyline Ltd"
          placeholderTextColor="#94A3B8"
          value={currentSurvey.clientName || ''}
          onChangeText={(text) => handleFieldChange('clientName', text)}
        />
      </View>

      {/* Description Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Survey Description <Text style={styles.required}>*</Text></Text>
        <TextInput
          style={[styles.input, styles.multilineInput]}
          placeholder="Provide a detailed description of the survey or inspection details..."
          placeholderTextColor="#94A3B8"
          value={currentSurvey.description || ''}
          onChangeText={(text) => handleFieldChange('description', text)}
          multiline
          numberOfLines={4}
        />
      </View>

      {/* Priority Selector */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Priority Level</Text>
        <View style={styles.priorityRow}>
          {priorities.map((p) => {
            const isSelected = currentSurvey.priority === p;
            let activeBg = '#2563EB'; // blue
            if (p === 'High') activeBg = '#EF4444'; // red
            if (p === 'Low') activeBg = '#10B981'; // green

            return (
              <Pressable
                key={p}
                style={[
                  styles.priorityButton,
                  isSelected && { backgroundColor: activeBg, borderColor: activeBg }
                ]}
                onPress={() => handleFieldChange('priority', p)}
              >
                <Text style={[styles.priorityText, isSelected && styles.priorityTextActive]}>
                  {p}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </View>

      {/* Date Picker Input */}
      <View style={styles.inputContainer}>
        <Text style={styles.label}>Survey Date</Text>
        <View style={styles.dateInputWrapper}>
          <TextInput
            style={[styles.input, { flex: 1, marginBottom: 0 }]}
            placeholder="YYYY-MM-DD"
            placeholderTextColor="#94A3B8"
            value={currentSurvey.date || ''}
            onChangeText={(text) => handleFieldChange('date', text)}
          />
          <Ionicons name="calendar" size={20} color="#64748B" style={styles.dateIcon} />
        </View>
      </View>

      {/* Attached Survey Assets Header */}
      <Text style={[styles.formTitle, { marginTop: 15 }]}>Inspection Assets</Text>

      {/* Camera Attachment Card */}
      <View style={styles.assetCard}>
        <View style={styles.assetHeader}>
          <View style={styles.assetTitleRow}>
            <Ionicons name="camera" size={20} color="#EF4444" />
            <Text style={styles.assetTitle}>Site Photo</Text>
          </View>
          <Pressable style={styles.attachBtn} onPress={() => router.push('/camera')}>
            <Text style={styles.attachBtnText}>
              {currentSurvey.photoUri ? 'Retake' : 'Capture'}
            </Text>
          </Pressable>
        </View>
        {currentSurvey.photoUri ? (
          <View style={styles.photoContainer}>
            <Image source={{ uri: currentSurvey.photoUri }} style={styles.photoPreview} />
            <View style={styles.photoMeta}>
              <Text style={styles.photoTime}>Time: {currentSurvey.photoTime}</Text>
              <Text style={styles.photoStatus}><Ionicons name="checkmark-circle" size={12} color="#10B981"/> Attached</Text>
            </View>
          </View>
        ) : (
          <Text style={styles.assetEmptyText}>No photo attached yet. Use the Camera Module to capture.</Text>
        )}
      </View>

      {/* Location Attachment Card */}
      <View style={styles.assetCard}>
        <View style={styles.assetHeader}>
          <View style={styles.assetTitleRow}>
            <Ionicons name="location" size={20} color="#10B981" />
            <Text style={styles.assetTitle}>Location Coordinates</Text>
          </View>
          <Pressable style={styles.attachBtn} onPress={() => router.push('/location')}>
            <Text style={styles.attachBtnText}>
              {currentSurvey.location ? 'Update' : 'Locate'}
            </Text>
          </Pressable>
        </View>
        {currentSurvey.location ? (
          <View style={styles.coordsRow}>
            <View style={styles.coordBox}>
              <Text style={styles.coordLabel}>Latitude</Text>
              <Text style={styles.coordValue}>{currentSurvey.location.latitude.toFixed(6)}°</Text>
            </View>
            <View style={styles.coordBox}>
              <Text style={styles.coordLabel}>Longitude</Text>
              <Text style={styles.coordValue}>{currentSurvey.location.longitude.toFixed(6)}°</Text>
            </View>
            <View style={styles.coordBox}>
              <Text style={styles.coordLabel}>Accuracy</Text>
              <Text style={styles.coordValue}>{currentSurvey.location.accuracy.toFixed(1)}m</Text>
            </View>
          </View>
        ) : (
          <Text style={styles.assetEmptyText}>No coordinates attached yet. Use Location Module to fetch.</Text>
        )}
      </View>

      {/* Contact Attachment Card */}
      <View style={styles.assetCard}>
        <View style={styles.assetHeader}>
          <View style={styles.assetTitleRow}>
            <Ionicons name="person" size={20} color="#8B5CF6" />
            <Text style={styles.assetTitle}>Site Contact</Text>
          </View>
          <Pressable style={styles.attachBtn} onPress={() => router.push('/contacts')}>
            <Text style={styles.attachBtnText}>
              {currentSurvey.contact ? 'Change' : 'Select'}
            </Text>
          </Pressable>
        </View>
        {currentSurvey.contact ? (
          <View style={styles.contactContainer}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarLetter}>
                {currentSurvey.contact.name.charAt(0).toUpperCase()}
              </Text>
            </View>
            <View style={styles.contactDetails}>
              <Text style={styles.contactName}>{currentSurvey.contact.name}</Text>
              <Text style={styles.contactNumber}>{currentSurvey.contact.number || 'No Number'}</Text>
            </View>
          </View>
        ) : (
          <Text style={styles.assetEmptyText}>No contact attached yet. Select a client/representative.</Text>
        )}
      </View>

      {/* Notes / Clipboard Card */}
      <View style={styles.assetCard}>
        <View style={styles.assetHeader}>
          <View style={styles.assetTitleRow}>
            <Ionicons name="clipboard" size={20} color="#F59E0B" />
            <Text style={styles.assetTitle}>Notes & Remarks</Text>
          </View>
          <Pressable style={styles.attachBtn} onPress={() => router.push('/clipboard')}>
            <Text style={styles.attachBtnText}>Paste Notes</Text>
          </Pressable>
        </View>
        {currentSurvey.notes ? (
          <View style={styles.notesContainer}>
            <Text style={styles.notesText} numberOfLines={3}>{currentSurvey.notes}</Text>
          </View>
        ) : (
          <Text style={styles.assetEmptyText}>No inspection notes attached. Type or paste from clipboard.</Text>
        )}
      </View>

      {/* Submit Button */}
      <PrimaryButton
        title="Preview Survey Details"
        onPress={handlePreview}
        type="primary"
        style={styles.submitBtn}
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
  formTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 15,
  },
  inputContainer: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
    marginBottom: 6,
  },
  required: {
    color: '#EF4444',
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingVertical: 12,
    paddingHorizontal: 16,
    fontSize: 15,
    color: '#0F172A',
  },
  multilineInput: {
    textAlignVertical: 'top',
    height: 100,
  },
  priorityRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  priorityButton: {
    flex: 1,
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingVertical: 10,
    marginHorizontal: 4,
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },
  priorityText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#475569',
  },
  priorityTextActive: {
    color: '#FFFFFF',
  },
  dateInputWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    overflow: 'hidden',
  },
  dateIcon: {
    paddingHorizontal: 12,
  },
  assetCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.03,
    shadowRadius: 3,
    elevation: 2,
  },
  assetHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  assetTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  assetTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#334155',
    marginLeft: 8,
  },
  attachBtn: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  attachBtnText: {
    color: '#2563EB',
    fontSize: 12,
    fontWeight: 'bold',
  },
  assetEmptyText: {
    color: '#94A3B8',
    fontSize: 13,
    fontStyle: 'italic',
  },
  photoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  photoPreview: {
    width: 60,
    height: 60,
    borderRadius: 8,
    marginRight: 12,
  },
  photoMeta: {
    flex: 1,
  },
  photoTime: {
    fontSize: 12,
    color: '#64748B',
  },
  photoStatus: {
    fontSize: 12,
    color: '#10B981',
    fontWeight: 'bold',
    marginTop: 4,
  },
  coordsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  coordBox: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 8,
    marginHorizontal: 3,
    alignItems: 'center',
  },
  coordLabel: {
    fontSize: 11,
    color: '#64748B',
  },
  coordValue: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 2,
  },
  contactContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  avatarCircle: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3E8FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarLetter: {
    color: '#8B5CF6',
    fontWeight: 'bold',
    fontSize: 16,
  },
  contactDetails: {
    flex: 1,
  },
  contactName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  contactNumber: {
    fontSize: 13,
    color: '#64748B',
  },
  notesContainer: {
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    padding: 10,
  },
  notesText: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 18,
  },
  submitBtn: {
    marginTop: 15,
  },
});