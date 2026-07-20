import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, Pressable, Modal, Image, Alert, ScrollView } from 'react-native';
import { useSurveys } from '../../context/SurveyContext';
import SurveyCard from '../../components/SurveyCard';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../../components/PrimaryButton';

export default function HistoryScreen() {
  const { surveys, deleteSurvey } = useSurveys();
  
  // Search and filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPriority, setSelectedPriority] = useState('All');
  
  // State to manage active survey detail view modal
  const [selectedSurvey, setSelectedSurvey] = useState(null);

  // Filter surveys based on search text and priority badge
  const filteredSurveys = surveys.filter((s) => {
    const matchesSearch = 
      s.siteName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.clientName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesPriority = 
      selectedPriority === 'All' || 
      s.priority === selectedPriority;

    return matchesSearch && matchesPriority;
  });

  // Action: Prompt confirmation before deleting a logged survey
  const handleDeleteConfirm = (id, siteName) => {
    Alert.alert(
      "Delete Inspection",
      `Are you sure you want to permanently delete the inspection record for "${siteName}"?`,
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Delete Record", 
          style: "destructive", 
          onPress: () => {
            deleteSurvey(id);
            // Close details modal if open and this survey is deleted
            if (selectedSurvey?.id === id) {
              setSelectedSurvey(null);
            }
          } 
        }
      ]
    );
  };

  const priorityFilters = ['All', 'High', 'Medium', 'Low'];

  // Helper for priority colors
  const getPriorityColor = (p) => {
    switch (p) {
      case 'High': return '#EF4444';
      case 'Medium': return '#F59E0B';
      default: return '#10B981';
    }
  };

  return (
    <View style={styles.container}>
      {/* Search Input */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#94A3B8" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search by site or client..."
          placeholderTextColor="#94A3B8"
          value={searchQuery}
          onChangeText={setSearchQuery}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => setSearchQuery('')} style={styles.clearSearch}>
            <Ionicons name="close-circle" size={18} color="#64748B" />
          </Pressable>
        )}
      </View>

      {/* Priority Filter Chips */}
      <View style={styles.filterWrapper}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
          {priorityFilters.map((p) => {
            const isSelected = selectedPriority === p;
            return (
              <Pressable
                key={p}
                style={[
                  styles.filterChip,
                  isSelected && { backgroundColor: '#2563EB', borderColor: '#2563EB' }
                ]}
                onPress={() => setSelectedPriority(p)}
              >
                <Text style={[styles.filterChipText, isSelected && styles.filterChipTextActive]}>
                  {p} Priority
                </Text>
              </Pressable>
            );
          })}
        </ScrollView>
      </View>

      {/* Surveys FlatList */}
      <FlatList
        data={filteredSurveys}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContainer}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="search-outline" size={60} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No Surveys Found</Text>
            <Text style={styles.emptySubtitle}>Try searching something else or adjust priority filter chips.</Text>
          </View>
        }
        renderItem={({ item }) => (
          <SurveyCard
            survey={item}
            onPress={() => setSelectedSurvey(item)}
            onDelete={() => handleDeleteConfirm(item.id, item.siteName)}
          />
        )}
      />

      {/* Full Survey Detail Modal */}
      <Modal
        visible={selectedSurvey !== null}
        animationType="slide"
        transparent={true}
        onRequestClose={() => setSelectedSurvey(null)}
      >
        <View style={styles.modalBackdrop}>
          <View style={styles.modalContent}>
            {/* Modal Header */}
            <View style={styles.modalHeader}>
              <View>
                <Text style={styles.modalId}>{selectedSurvey?.id}</Text>
                <Text style={styles.modalTitle} numberOfLines={1}>{selectedSurvey?.siteName}</Text>
              </View>
              <Pressable style={styles.modalCloseBtn} onPress={() => setSelectedSurvey(null)}>
                <Ionicons name="close" size={24} color="#64748B" />
              </Pressable>
            </View>

            {/* Modal Body Scrollview */}
            <ScrollView style={styles.modalBody} contentContainerStyle={styles.modalBodyContent}>
              
              {/* Site Details Group */}
              <View style={styles.modalDetailRow}>
                <View style={styles.modalDetailCol}>
                  <Text style={styles.detailLabel}>CLIENT</Text>
                  <Text style={styles.detailVal}>{selectedSurvey?.clientName}</Text>
                </View>
                <View style={[styles.modalDetailCol, { alignItems: 'flex-end' }]}>
                  <Text style={styles.detailLabel}>PRIORITY</Text>
                  <View style={[styles.priorityBadge, { backgroundColor: getPriorityColor(selectedSurvey?.priority) + '20' }]}>
                    <Text style={[styles.priorityBadgeText, { color: getPriorityColor(selectedSurvey?.priority) }]}>
                      {selectedSurvey?.priority}
                    </Text>
                  </View>
                </View>
              </View>

              <View style={styles.modalDetailRow}>
                <View style={styles.modalDetailCol}>
                  <Text style={styles.detailLabel}>DATE LOGGED</Text>
                  <Text style={styles.detailVal}>{selectedSurvey?.date}</Text>
                </View>
              </View>

              <View style={styles.modalSectionDivider} />

              {/* Description */}
              <Text style={styles.detailSectionLabel}>Inspection Summary</Text>
              <Text style={styles.detailDescription}>{selectedSurvey?.description}</Text>

              <View style={styles.modalSectionDivider} />

              {/* Photo Display */}
              <Text style={styles.detailSectionLabel}>Inspection Geotag Photo</Text>
              {selectedSurvey?.photoUri ? (
                <View style={styles.modalPhotoContainer}>
                  <Image source={{ uri: selectedSurvey.photoUri }} style={styles.modalPhoto} />
                  <Text style={styles.modalPhotoTime}>Captured: {selectedSurvey.photoTime}</Text>
                </View>
              ) : (
                <Text style={styles.modalEmptyAsset}>No image attached to this survey.</Text>
              )}

              <View style={styles.modalSectionDivider} />

              {/* GPS Coordinates */}
              <Text style={styles.detailSectionLabel}>GPS Coordinates</Text>
              {selectedSurvey?.location ? (
                <View style={styles.modalLocationBox}>
                  <View style={styles.locItem}>
                    <Text style={styles.locItemLabel}>Latitude:</Text>
                    <Text style={styles.locItemVal}>{selectedSurvey.location.latitude.toFixed(6)}°</Text>
                  </View>
                  <View style={styles.locItem}>
                    <Text style={styles.locItemLabel}>Longitude:</Text>
                    <Text style={styles.locItemVal}>{selectedSurvey.location.longitude.toFixed(6)}°</Text>
                  </View>
                  <View style={styles.locItem}>
                    <Text style={styles.locItemLabel}>Accuracy:</Text>
                    <Text style={styles.locItemVal}>± {selectedSurvey.location.accuracy.toFixed(1)} m</Text>
                  </View>
                </View>
              ) : (
                <Text style={styles.modalEmptyAsset}>No coordinates mapped to this inspection.</Text>
              )}

              <View style={styles.modalSectionDivider} />

              {/* Contact */}
              <Text style={styles.detailSectionLabel}>Representative Liaison</Text>
              {selectedSurvey?.contact ? (
                <View style={styles.modalContactCard}>
                  <View style={styles.modalContactAvatar}>
                    <Text style={styles.modalContactAvatarText}>
                      {selectedSurvey.contact.name.charAt(0).toUpperCase()}
                    </Text>
                  </View>
                  <View>
                    <Text style={styles.modalContactName}>{selectedSurvey.contact.name}</Text>
                    <Text style={styles.modalContactPhone}>{selectedSurvey.contact.number || 'No Number'}</Text>
                  </View>
                </View>
              ) : (
                <Text style={styles.modalEmptyAsset}>No contact linked.</Text>
              )}

              <View style={styles.modalSectionDivider} />

              {/* Remarks/Notes */}
              <Text style={styles.detailSectionLabel}>Inspection Field Notes</Text>
              {selectedSurvey?.notes ? (
                <Text style={styles.modalNotesText}>{selectedSurvey.notes}</Text>
              ) : (
                <Text style={styles.modalEmptyAsset}>No notes submitted.</Text>
              )}

            </ScrollView>

            {/* Modal Bottom Controls */}
            <View style={styles.modalFooter}>
              <PrimaryButton
                title="Delete Survey Record"
                onPress={() => handleDeleteConfirm(selectedSurvey?.id, selectedSurvey?.siteName)}
                type="danger"
                style={styles.modalDeleteBtn}
              />
              <PrimaryButton
                title="Close Summary"
                onPress={() => setSelectedSurvey(null)}
                type="secondary"
                style={styles.modalCloseLink}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingTop: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    marginHorizontal: 16,
    paddingHorizontal: 12,
    height: 48,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 2,
    elevation: 1,
  },
  searchIcon: {
    marginRight: 8,
  },
  searchInput: {
    flex: 1,
    fontSize: 15,
    color: '#0F172A',
  },
  clearSearch: {
    padding: 4,
  },
  filterWrapper: {
    marginVertical: 12,
  },
  filterRow: {
    paddingHorizontal: 12,
  },
  filterChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#E2E8F0',
    borderRadius: 20,
    paddingHorizontal: 16,
    paddingVertical: 6,
    marginHorizontal: 4,
  },
  filterChipText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  filterChipTextActive: {
    color: '#FFFFFF',
  },
  listContainer: {
    paddingBottom: 20,
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 100,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#475569',
    marginTop: 16,
  },
  emptySubtitle: {
    fontSize: 13,
    color: '#94A3B8',
    textAlign: 'center',
    marginTop: 6,
    paddingHorizontal: 40,
  },
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    height: '85%',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 10,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  modalId: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#3B82F6',
    letterSpacing: 1,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 2,
  },
  modalCloseBtn: {
    padding: 6,
    backgroundColor: '#F1F5F9',
    borderRadius: 20,
  },
  modalBody: {
    flex: 1,
  },
  modalBodyContent: {
    padding: 20,
    paddingBottom: 40,
  },
  modalDetailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 4,
  },
  modalDetailCol: {
    flex: 1,
  },
  detailLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#94A3B8',
    letterSpacing: 1,
    marginBottom: 4,
  },
  detailVal: {
    fontSize: 14,
    color: '#334155',
    fontWeight: '600',
  },
  priorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  priorityBadgeText: {
    fontSize: 12,
    fontWeight: 'bold',
  },
  modalSectionDivider: {
    height: 1,
    backgroundColor: '#F1F5F9',
    marginVertical: 16,
  },
  detailSectionLabel: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#475569',
    marginBottom: 8,
  },
  detailDescription: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
  },
  modalPhotoContainer: {
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  modalPhoto: {
    width: '100%',
    height: 180,
    resizeMode: 'cover',
  },
  modalPhotoTime: {
    fontSize: 12,
    color: '#64748B',
    padding: 8,
    backgroundColor: '#F8FAFC',
    textAlign: 'center',
  },
  modalEmptyAsset: {
    fontSize: 13,
    color: '#94A3B8',
    fontStyle: 'italic',
    paddingVertical: 4,
  },
  modalLocationBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 12,
  },
  locItem: {
    flexDirection: 'row',
    paddingVertical: 3,
  },
  locItemLabel: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
    width: 90,
  },
  locItemVal: {
    fontSize: 13,
    color: '#1E293B',
    fontFamily: 'monospace',
  },
  modalContactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 10,
    padding: 12,
  },
  modalContactAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: '#F3E8FF',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  modalContactAvatarText: {
    color: '#8B5CF6',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalContactName: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  modalContactPhone: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  modalNotesText: {
    fontSize: 13,
    color: '#334155',
    lineHeight: 18,
    backgroundColor: '#F8FAFC',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  modalFooter: {
    paddingHorizontal: 20,
    paddingBottom: 25,
    borderTopWidth: 1,
    borderTopColor: '#F1F5F9',
    paddingTop: 15,
  },
  modalDeleteBtn: {
    marginVertical: 4,
  },
  modalCloseLink: {
    marginVertical: 4,
  },
});