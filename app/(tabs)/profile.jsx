import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  View,
  ScrollView,
  Pressable,
  Image,
  Alert,
  ActivityIndicator,
  Modal,
} from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useSurveys } from '../../context/SurveyContext';
import { Ionicons } from '@expo/vector-icons';

export default function ProfileScreen() {
  const { surveys, profilePhoto, setProfilePhoto } = useSurveys();
  const [isLoading, setIsLoading] = useState(false);
  const [showPickerModal, setShowPickerModal] = useState(false);

  const totalCount = surveys.length;
  const highCount = surveys.filter((s) => s.priority === 'High').length;
  const mediumCount = surveys.filter((s) => s.priority === 'Medium').length;
  const lowCount = surveys.filter((s) => s.priority === 'Low').length;

  const pickFromGallery = async () => {
    setShowPickerModal(false);
    setIsLoading(true);
    try {
      const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please allow access to your photo library.');
        return;
      }
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });
      if (!result.canceled && result.assets.length > 0) {
        setProfilePhoto(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Error', 'Failed to pick image. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const pickFromCamera = async () => {
    setShowPickerModal(false);
    setIsLoading(true);
    try {
      const { status } = await ImagePicker.requestCameraPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission Required', 'Please allow camera access.');
        return;
      }
      const result = await ImagePicker.launchCameraAsync({
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.85,
      });
      if (!result.canceled && result.assets.length > 0) {
        setProfilePhoto(result.assets[0].uri);
      }
    } catch {
      Alert.alert('Error', 'Failed to open camera. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const removePhoto = () => {
    setShowPickerModal(false);
    Alert.alert('Remove Photo', 'Are you sure you want to remove your profile picture?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Remove', style: 'destructive', onPress: () => setProfilePhoto(null) },
    ]);
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Profile Header Avatar Card */}
      <View style={styles.avatarCard}>
        <Pressable style={styles.avatarWrapper} onPress={() => setShowPickerModal(true)}>
          {isLoading ? (
            <View style={styles.avatarCircle}>
              <ActivityIndicator size="large" color="#2563EB" />
            </View>
          ) : profilePhoto ? (
            <Image source={{ uri: profilePhoto }} style={styles.avatarImage} />
          ) : (
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarInitials}>AK</Text>
            </View>
          )}
          <View style={styles.editBadge}>
            <Ionicons name="camera" size={14} color="#FFFFFF" />
          </View>
        </Pressable>

        <Text style={styles.nameText}>Ankit Kumar</Text>
        <Text style={styles.roleText}>Student &amp; Lead Developer</Text>
        <View style={styles.academicBadge}>
          <Text style={styles.academicBadgeText}>Roll No: 2026CS88</Text>
        </View>

        <Pressable style={styles.changePhotoBtn} onPress={() => setShowPickerModal(true)}>
          <Ionicons name="image-outline" size={16} color="#2563EB" />
          <Text style={styles.changePhotoBtnText}>
            {profilePhoto ? 'Change Photo' : 'Add Profile Photo'}
          </Text>
        </Pressable>
      </View>

      {/* Live Stats */}
      <Text style={styles.sectionTitle}>Survey &amp; Inspection Stats</Text>
      <View style={styles.statsGrid}>
        <View style={[styles.statBox, styles.totalBox]}>
          <Text style={styles.statNum}>{totalCount}</Text>
          <Text style={styles.statLabel}>Total Inspections</Text>
        </View>
        <View style={[styles.statBox, styles.highBox]}>
          <Text style={styles.statNum}>{highCount}</Text>
          <Text style={styles.statLabel}>High Priority</Text>
        </View>
        <View style={[styles.statBox, styles.mediumBox]}>
          <Text style={styles.statNum}>{mediumCount}</Text>
          <Text style={styles.statLabel}>Medium Priority</Text>
        </View>
        <View style={[styles.statBox, styles.lowBox]}>
          <Text style={styles.statNum}>{lowCount}</Text>
          <Text style={styles.statLabel}>Low Priority</Text>
        </View>
      </View>

      {/* Academic Metadata */}
      <Text style={styles.sectionTitle}>Academic Metadata</Text>
      <View style={styles.infoCard}>
        <View style={styles.infoRow}>
          <Ionicons name="book" size={20} color="#2563EB" style={styles.infoIcon} />
          <View>
            <Text style={styles.infoLabel}>COURSE</Text>
            <Text style={styles.infoValue}>Mobile App Development (React Native)</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoRow}>
          <Ionicons name="layers" size={20} color="#10B981" style={styles.infoIcon} />
          <View>
            <Text style={styles.infoLabel}>PROJECT ASSIGNMENT</Text>
            <Text style={styles.infoValue}>Smart Field Survey &amp; Inspection App</Text>
          </View>
        </View>
        <View style={styles.divider} />
        <View style={styles.infoRow}>
          <Ionicons name="time" size={20} color="#F59E0B" style={styles.infoIcon} />
          <View>
            <Text style={styles.infoLabel}>SUBMISSION SEMESTER</Text>
            <Text style={styles.infoValue}>Fall Semester 2026</Text>
          </View>
        </View>
      </View>

      {/* Modules Checklist */}
      <Text style={styles.sectionTitle}>Completed Core Modules</Text>
      <View style={styles.checklistCard}>
        {[
          'Module 1: Dashboard with Student Details',
          'Module 2: Field Input Validation Form',
          'Module 3: Camera Capture & Timestamp API',
          'Module 4: Location Latitude & Longitude Tracker',
          'Module 5: Contacts Search & pull-to-refresh',
          'Module 6: Clipboard Manager & Note Pasters',
          'Module 7: Combined Survey Preview',
          'Module 8: History filtering & search records',
        ].map((item, idx) => (
          <View key={idx} style={styles.checkRow}>
            <Ionicons name="checkmark-circle" size={18} color="#10B981" />
            <Text style={styles.checkText}>{item}</Text>
          </View>
        ))}
      </View>

      {/* Bottom Sheet Modal for picking source */}
      <Modal
        visible={showPickerModal}
        transparent
        animationType="slide"
        onRequestClose={() => setShowPickerModal(false)}
      >
        <Pressable style={styles.modalOverlay} onPress={() => setShowPickerModal(false)}>
          <View style={styles.bottomSheet}>
            <View style={styles.sheetHandle} />
            <Text style={styles.sheetTitle}>Profile Photo</Text>
            <Text style={styles.sheetSubtitle}>Choose how to set your profile picture</Text>

            <Pressable style={styles.sheetOption} onPress={pickFromGallery}>
              <View style={[styles.sheetOptionIcon, { backgroundColor: '#EFF6FF' }]}>
                <Ionicons name="images" size={24} color="#2563EB" />
              </View>
              <View style={styles.sheetOptionText}>
                <Text style={styles.sheetOptionTitle}>Choose from Gallery</Text>
                <Text style={styles.sheetOptionSub}>Pick a photo from your library</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
            </Pressable>

            <View style={styles.optionDivider} />

            <Pressable style={styles.sheetOption} onPress={pickFromCamera}>
              <View style={[styles.sheetOptionIcon, { backgroundColor: '#ECFDF5' }]}>
                <Ionicons name="camera" size={24} color="#10B981" />
              </View>
              <View style={styles.sheetOptionText}>
                <Text style={styles.sheetOptionTitle}>Take a Photo</Text>
                <Text style={styles.sheetOptionSub}>Use your camera right now</Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
            </Pressable>

            {profilePhoto && (
              <>
                <View style={styles.optionDivider} />
                <Pressable style={styles.sheetOption} onPress={removePhoto}>
                  <View style={[styles.sheetOptionIcon, { backgroundColor: '#FEF2F2' }]}>
                    <Ionicons name="trash" size={24} color="#EF4444" />
                  </View>
                  <View style={styles.sheetOptionText}>
                    <Text style={[styles.sheetOptionTitle, { color: '#EF4444' }]}>
                      Remove Photo
                    </Text>
                    <Text style={styles.sheetOptionSub}>Revert to initials avatar</Text>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
                </Pressable>
              </>
            )}

            <Pressable style={styles.cancelBtn} onPress={() => setShowPickerModal(false)}>
              <Text style={styles.cancelBtnText}>Cancel</Text>
            </Pressable>
          </View>
        </Pressable>
      </Modal>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F8FAFC' },
  contentContainer: { padding: 20, paddingBottom: 40 },
  avatarCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 6,
    elevation: 2,
    marginBottom: 20,
  },
  avatarWrapper: { position: 'relative', marginBottom: 16 },
  avatarCircle: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: '#EFF6FF',
    borderWidth: 3,
    borderColor: '#2563EB',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: '#2563EB',
  },
  avatarInitials: { fontSize: 34, fontWeight: 'bold', color: '#2563EB' },
  editBadge: {
    position: 'absolute',
    bottom: 2,
    right: 2,
    backgroundColor: '#2563EB',
    width: 28,
    height: 28,
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  changePhotoBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1.5,
    borderColor: '#BFDBFE',
    backgroundColor: '#EFF6FF',
    gap: 6,
  },
  changePhotoBtnText: { color: '#2563EB', fontSize: 13, fontWeight: '600' },
  nameText: { fontSize: 20, fontWeight: 'bold', color: '#0F172A' },
  roleText: { fontSize: 13, color: '#64748B', marginTop: 4 },
  academicBadge: {
    backgroundColor: '#EFF6FF',
    borderWidth: 1,
    borderColor: '#BFDBFE',
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 12,
  },
  academicBadgeText: { color: '#2563EB', fontSize: 12, fontWeight: 'bold' },
  sectionTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#475569',
    marginBottom: 12,
    marginTop: 10,
    letterSpacing: 0.5,
  },
  statsGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', marginBottom: 10 },
  statBox: {
    width: '48%',
    borderRadius: 14,
    padding: 16,
    marginVertical: 6,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 3,
    elevation: 1,
  },
  totalBox: { backgroundColor: '#EFF6FF', borderWidth: 1, borderColor: '#DBEAFE' },
  highBox: { backgroundColor: '#FEF2F2', borderWidth: 1, borderColor: '#FEE2E2' },
  mediumBox: { backgroundColor: '#FFFBEB', borderWidth: 1, borderColor: '#FEF3C7' },
  lowBox: { backgroundColor: '#ECFDF5', borderWidth: 1, borderColor: '#D1FAE5' },
  statNum: { fontSize: 24, fontWeight: 'bold', color: '#0F172A' },
  statLabel: { fontSize: 11, color: '#64748B', fontWeight: '600', marginTop: 4 },
  infoCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 3,
    elevation: 2,
    marginBottom: 20,
  },
  infoRow: { flexDirection: 'row', alignItems: 'center' },
  infoIcon: { marginRight: 14 },
  infoLabel: { fontSize: 9, fontWeight: 'bold', color: '#94A3B8', letterSpacing: 1.5 },
  infoValue: { fontSize: 14, color: '#1E293B', fontWeight: '600', marginTop: 2 },
  divider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 12 },
  checklistCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 3,
    elevation: 2,
  },
  checkRow: { flexDirection: 'row', alignItems: 'center', paddingVertical: 6 },
  checkText: { fontSize: 13, color: '#334155', marginLeft: 10, fontWeight: '500' },
  // Modal
  modalOverlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.45)', justifyContent: 'flex-end' },
  bottomSheet: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingHorizontal: 20,
    paddingBottom: 36,
    paddingTop: 12,
  },
  sheetHandle: {
    width: 40,
    height: 4,
    backgroundColor: '#CBD5E1',
    borderRadius: 2,
    alignSelf: 'center',
    marginBottom: 18,
  },
  sheetTitle: { fontSize: 18, fontWeight: 'bold', color: '#0F172A', textAlign: 'center', marginBottom: 4 },
  sheetSubtitle: { fontSize: 13, color: '#64748B', textAlign: 'center', marginBottom: 20 },
  sheetOption: { flexDirection: 'row', alignItems: 'center', paddingVertical: 12 },
  sheetOptionIcon: { width: 48, height: 48, borderRadius: 14, justifyContent: 'center', alignItems: 'center', marginRight: 14 },
  sheetOptionText: { flex: 1 },
  sheetOptionTitle: { fontSize: 15, fontWeight: '600', color: '#1E293B' },
  sheetOptionSub: { fontSize: 12, color: '#64748B', marginTop: 2 },
  optionDivider: { height: 1, backgroundColor: '#F1F5F9', marginVertical: 4 },
  cancelBtn: { marginTop: 16, backgroundColor: '#F1F5F9', borderRadius: 14, paddingVertical: 14, alignItems: 'center' },
  cancelBtnText: { fontSize: 15, fontWeight: '600', color: '#475569' },
});
