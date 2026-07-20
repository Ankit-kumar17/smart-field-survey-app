import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, TextInput, Alert, Pressable, ScrollView } from 'react-native';
import * as Clipboard from 'expo-clipboard';
import { useSurveys } from '../context/SurveyContext';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';

export default function ClipboardScreen() {
  const { currentSurvey, updateCurrentSurvey } = useSurveys();
  
  // Generate a random temporary Survey Session ID
  const [tempId, setTempId] = useState('');
  useEffect(() => {
    setTempId(`SRV-${Math.floor(1000 + Math.random() * 9000)}-TMP`);
  }, []);

  // Action: Copy Survey ID to Clipboard
  const handleCopySurveyId = async () => {
    await Clipboard.setStringAsync(tempId);
    Alert.alert("Copied!", `Survey ID "${tempId}" copied to clipboard!`);
  };

  // Action: Copy Contact Number to Clipboard
  const handleCopyContactNumber = async () => {
    if (!currentSurvey.contact?.number) {
      Alert.alert("Clipboard Error", "No contact number is attached to the active survey. Select a contact first.");
      return;
    }
    const num = currentSurvey.contact.number;
    await Clipboard.setStringAsync(num);
    Alert.alert("Copied!", `Representative number "${num}" copied to clipboard!`);
  };

  // Action: Copy Location coordinates to Clipboard
  const handleCopyLocation = async () => {
    if (!currentSurvey.location) {
      Alert.alert("Clipboard Error", "No GPS coordinates are attached to the active survey. Fetch location first.");
      return;
    }
    const { latitude, longitude } = currentSurvey.location;
    const coordStr = `${latitude.toFixed(6)}, ${longitude.toFixed(6)}`;
    await Clipboard.setStringAsync(coordStr);
    Alert.alert("Copied!", `GPS Coordinates "${coordStr}" copied to clipboard!`);
  };

  // Action: Paste notes from device clipboard into draft survey
  const handlePasteNotes = async () => {
    try {
      const clipboardContent = await Clipboard.getStringAsync();
      if (!clipboardContent) {
        Alert.alert("Paste Warning", "Your device clipboard is empty.");
        return;
      }
      
      // Update draft notes in context
      const existingNotes = currentSurvey.notes || '';
      const separator = existingNotes ? '\n' : '';
      updateCurrentSurvey({ notes: existingNotes + separator + clipboardContent });
      
      Alert.alert("Pasted!", "Notes appended from clipboard successfully!");
    } catch (error) {
      console.error("Failed to read clipboard:", error);
      Alert.alert("Error", "Could not read text from device clipboard.");
    }
  };

  // Action: Clear Device Clipboard
  const handleClearClipboard = async () => {
    await Clipboard.setStringAsync('');
    Alert.alert("Clipboard Cleared", "The device clipboard text has been cleared.");
  };

  // Action: Clear Draft Notes
  const handleClearDraftNotes = () => {
    updateCurrentSurvey({ notes: '' });
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Module Title Card */}
      <View style={styles.infoCard}>
        <Ionicons name="clipboard-outline" size={32} color="#F59E0B" />
        <Text style={styles.infoTitle}>Clipboard Utility Hub</Text>
        <Text style={styles.infoSubtitle}>
          Copy active inspection details to send to colleagues, or paste external notes straight into your survey.
        </Text>
      </View>

      {/* Copy Actions Section */}
      <Text style={styles.sectionTitle}>Copy Inspection Details</Text>
      
      {/* Survey Session ID Card */}
      <View style={styles.copyCard}>
        <View style={styles.copyCardLeft}>
          <Text style={styles.copyLabel}>Survey Session ID</Text>
          <Text style={styles.copyVal} numberOfLines={1}>{tempId}</Text>
        </View>
        <Pressable style={styles.copyBtn} onPress={handleCopySurveyId}>
          <Ionicons name="copy" size={20} color="#2563EB" />
        </Pressable>
      </View>

      {/* Contact Number Card */}
      <View style={styles.copyCard}>
        <View style={styles.copyCardLeft}>
          <Text style={styles.copyLabel}>Attached Contact Number</Text>
          <Text style={[styles.copyVal, !currentSurvey.contact?.number && styles.emptyVal]} numberOfLines={1}>
            {currentSurvey.contact?.number || 'No Contact Linked'}
          </Text>
        </View>
        <Pressable 
          style={[styles.copyBtn, !currentSurvey.contact?.number && styles.disabledCopyBtn]} 
          onPress={handleCopyContactNumber}
          disabled={!currentSurvey.contact?.number}
        >
          <Ionicons name="copy" size={20} color={currentSurvey.contact?.number ? "#2563EB" : "#94A3B8"} />
        </Pressable>
      </View>

      {/* Location Coordinates Card */}
      <View style={styles.copyCard}>
        <View style={styles.copyCardLeft}>
          <Text style={styles.copyLabel}>Attached Coordinates</Text>
          <Text style={[styles.copyVal, !currentSurvey.location && styles.emptyVal]} numberOfLines={1}>
            {currentSurvey.location 
              ? `${currentSurvey.location.latitude.toFixed(6)}, ${currentSurvey.location.longitude.toFixed(6)}`
              : 'No GPS Location Linked'
            }
          </Text>
        </View>
        <Pressable 
          style={[styles.copyBtn, !currentSurvey.location && styles.disabledCopyBtn]} 
          onPress={handleCopyLocation}
          disabled={!currentSurvey.location}
        >
          <Ionicons name="copy" size={20} color={currentSurvey.location ? "#2563EB" : "#94A3B8"} />
        </Pressable>
      </View>

      {/* Paste & Notes Input Section */}
      <Text style={styles.sectionTitle}>Survey Remarks / Notes</Text>
      
      <View style={styles.notesBox}>
        <Text style={styles.notesLabel}>ACTIVE SURVEY REMARKS</Text>
        <TextInput
          style={styles.notesInput}
          multiline
          numberOfLines={6}
          placeholder="Paste or type additional site inspections, raw measurements, or weather logs here..."
          placeholderTextColor="#94A3B8"
          value={currentSurvey.notes || ''}
          onChangeText={(text) => updateCurrentSurvey({ notes: text })}
        />
        
        {/* Actions inside Notes Box */}
        <View style={styles.notesActionsRow}>
          <Pressable style={[styles.notesBtn, styles.clearNotesBtn]} onPress={handleClearDraftNotes}>
            <Ionicons name="trash-outline" size={16} color="#EF4444" />
            <Text style={styles.clearNotesBtnText}>Clear Notes</Text>
          </Pressable>

          <Pressable style={[styles.notesBtn, styles.pasteNotesBtn]} onPress={handlePasteNotes}>
            <Ionicons name="clipboard" size={16} color="#FFFFFF" />
            <Text style={styles.pasteNotesBtnText}>Paste Clipboard</Text>
          </Pressable>
        </View>
      </View>

      {/* Utility Actions */}
      <View style={styles.utilityActions}>
        <PrimaryButton
          title="Clear Device Clipboard Buffer"
          onPress={handleClearClipboard}
          type="danger"
          style={styles.clearDeviceClipboardBtn}
        />
        <PrimaryButton
          title="Return to Survey Form"
          onPress={() => router.navigate('/(tabs)/survey')}
          type="primary"
          style={styles.returnBtn}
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
  infoCard: {
    backgroundColor: '#FFFBEB', // amber-50
    borderColor: '#FEF3C7', // amber-100
    borderWidth: 1,
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#D97706', // amber-600
    marginTop: 10,
    marginBottom: 6,
  },
  infoSubtitle: {
    fontSize: 13,
    color: '#B45309', // amber-700
    textAlign: 'center',
    lineHeight: 18,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#475569',
    marginBottom: 10,
    marginTop: 10,
  },
  copyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 2,
    elevation: 1,
  },
  copyCardLeft: {
    flex: 1,
    marginRight: 10,
  },
  copyLabel: {
    fontSize: 12,
    color: '#94A3B8',
    fontWeight: 'bold',
  },
  copyVal: {
    fontSize: 15,
    fontWeight: '600',
    color: '#1E293B',
    marginTop: 4,
  },
  emptyVal: {
    color: '#EF4444',
    fontStyle: 'italic',
    fontWeight: '400',
  },
  copyBtn: {
    backgroundColor: '#EFF6FF',
    width: 44,
    height: 44,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  disabledCopyBtn: {
    backgroundColor: '#F1F5F9',
  },
  notesBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 2,
    elevation: 1,
    marginBottom: 20,
  },
  notesLabel: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#94A3B8',
    letterSpacing: 1.5,
    marginBottom: 8,
  },
  notesInput: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 12,
    fontSize: 14,
    color: '#0F172A',
    height: 120,
    textAlignVertical: 'top',
  },
  notesActionsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
  },
  notesBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 6,
  },
  clearNotesBtn: {
    backgroundColor: '#FEE2E2',
  },
  clearNotesBtnText: {
    color: '#EF4444',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  pasteNotesBtn: {
    backgroundColor: '#F59E0B',
  },
  pasteNotesBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
    marginLeft: 6,
  },
  utilityActions: {
    marginTop: 5,
  },
  clearDeviceClipboardBtn: {
    width: '100%',
    marginVertical: 4,
  },
  returnBtn: {
    width: '100%',
    marginVertical: 4,
  },
});
