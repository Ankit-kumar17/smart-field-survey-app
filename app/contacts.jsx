import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, FlatList, TextInput, ActivityIndicator, Pressable, RefreshControl, Alert } from 'react-native';
import * as Contacts from 'expo-contacts';
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useSurveys } from '../context/SurveyContext';
import { Ionicons } from '@expo/vector-icons';

export default function ContactsScreen() {
  const [contactsPermission, setContactsPermission] = useState(null);
  const [contacts, setContacts] = useState([]);
  const [filteredContacts, setFilteredContacts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  // Access context to attach representative/client to active survey
  const { updateCurrentSurvey } = useSurveys();

  // Mock contacts list to ensure functionality on simulators or empty devices
  const mockContacts = [
    { id: 'm1', name: 'Rohan Sharma (Site Manager)', phoneNumbers: [{ number: '+91 98765 43210' }] },
    { id: 'm2', name: 'Priya Patel (Client Rep)', phoneNumbers: [{ number: '+91 87654 32109' }] },
    { id: 'm3', name: 'Amit Verma (Safety Inspector)', phoneNumbers: [{ number: '+91 76543 21098' }] },
    { id: 'm4', name: 'Sneha Reddy (Lead Engineer)', phoneNumbers: [{ number: '+91 95432 10987' }] },
    { id: 'm5', name: 'Deepak Rao (Assistant)', phoneNumbers: [] } // Test case for 'No Number'
  ];

  // Request permissions on load
  useEffect(() => {
    loadContacts();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadContacts = async () => {
    try {
      setLoading(true);
      const { status } = await Contacts.requestPermissionsAsync();
      setContactsPermission(status === 'granted');

      if (status === 'granted') {
        const { data } = await Contacts.getContactsAsync({
          fields: [Contacts.Fields.PhoneNumbers, Contacts.Fields.Emails],
        });

        if (data.length > 0) {
          // If device has actual contacts, combine with mock contacts for rich testing
          const formatted = data.map((c) => ({
            id: c.id,
            name: c.name,
            phoneNumbers: c.phoneNumbers || []
          }));
          setContacts([...formatted, ...mockContacts]);
          setFilteredContacts([...formatted, ...mockContacts]);
        } else {
          // Fallback to mock contacts if device contacts list is empty (e.g. simulator)
          setContacts(mockContacts);
          setFilteredContacts(mockContacts);
        }
      } else {
        // Fallback to mock contacts if permission denied (just to allow simulation/testing)
        setContacts(mockContacts);
        setFilteredContacts(mockContacts);
      }
    } catch (error) {
      console.error("Error reading contacts:", error);
      setContacts(mockContacts);
      setFilteredContacts(mockContacts);
    } finally {
      setLoading(false);
    }
  };

  // Handle Search Query changes
  const handleSearch = (text) => {
    setSearchQuery(text);
    if (!text.trim()) {
      setFilteredContacts(contacts);
      return;
    }
    const filtered = contacts.filter((c) =>
      c.name.toLowerCase().includes(text.toLowerCase())
    );
    setFilteredContacts(filtered);
  };

  // Pull-to-Refresh simulation
  const onRefresh = async () => {
    setRefreshing(true);
    await loadContacts();
    setSearchQuery('');
    setRefreshing(false);
  };

  // Action: Copy number to clipboard
  const handleCopyNumber = async (name, number) => {
    if (!number) {
      Alert.alert("Error", "This contact does not have a registered phone number.");
      return;
    }
    await Clipboard.setStringAsync(number);
    Alert.alert("Success", `Copied ${name}'s number to clipboard!`);
  };

  // Action: Link contact to active survey draft
  const handleSelectContact = (contact) => {
    const number = contact.phoneNumbers && contact.phoneNumbers.length > 0 
      ? contact.phoneNumbers[0].number 
      : '';

    updateCurrentSurvey({
      contact: {
        name: contact.name,
        number: number,
      }
    });

    Alert.alert(
      "Contact Linked",
      `${contact.name} linked as Representative for the Active Survey!`,
      [{ text: "OK", onPress: () => router.navigate('/(tabs)/survey') }]
    );
  };

  // Helper: Get random color for avatar based on character initial code
  const getAvatarColor = (initial) => {
    const code = initial.charCodeAt(0) || 0;
    const colors = [
      '#EF4444', // Red
      '#3B82F6', // Blue
      '#10B981', // Green
      '#8B5CF6', // Purple
      '#F59E0B', // Amber
      '#EC4899', // Pink
      '#06B6D4', // Cyan
    ];
    return colors[code % colors.length];
  };

  // Render permissions explanation if checking
  if (contactsPermission === null && loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Loading contacts interface...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Search Bar */}
      <View style={styles.searchContainer}>
        <Ionicons name="search" size={20} color="#94A3B8" style={styles.searchIcon} />
        <TextInput
          style={styles.searchInput}
          placeholder="Search contacts..."
          placeholderTextColor="#94A3B8"
          value={searchQuery}
          onChangeText={handleSearch}
        />
        {searchQuery.length > 0 && (
          <Pressable onPress={() => handleSearch('')} style={styles.clearSearch}>
            <Ionicons name="close-circle" size={18} color="#64748B" />
          </Pressable>
        )}
      </View>

      {/* Contact Counter */}
      <View style={styles.counterRow}>
        <Text style={styles.counterText}>
          {filteredContacts.length} {filteredContacts.length === 1 ? 'Contact' : 'Contacts'} Found
        </Text>
        {contactsPermission === false && (
          <View style={styles.permissionBadge}>
            <Text style={styles.permissionBadgeText}>Simulated Mode (No API Permission)</Text>
          </View>
        )}
      </View>

      {/* FlatList with Contacts */}
      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={['#2563EB']} />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Ionicons name="people-outline" size={60} color="#CBD5E1" />
            <Text style={styles.emptyTitle}>No Contacts Found</Text>
            <Text style={styles.emptySubtitle}>Try searching for a different name or pull down to refresh.</Text>
          </View>
        }
        renderItem={({ item }) => {
          const number = item.phoneNumbers && item.phoneNumbers.length > 0
            ? item.phoneNumbers[0].number
            : null;
          const initial = item.name.charAt(0).toUpperCase();

          return (
            <View style={styles.contactCard}>
              {/* Dynamic Initial Avatar */}
              <View style={[styles.avatarCircle, { backgroundColor: getAvatarColor(initial) }]}>
                <Text style={styles.avatarText}>{initial}</Text>
              </View>

              {/* Contact Details */}
              <View style={styles.contactDetails}>
                <Text style={styles.contactName}>{item.name}</Text>
                <Text style={[styles.contactPhone, !number && styles.noPhone]}>
                  {number ? number : 'No Number'}
                </Text>
              </View>

              {/* Action Buttons */}
              <View style={styles.actionGroup}>
                {/* Copy Button */}
                {number && (
                  <Pressable 
                    style={styles.iconButton} 
                    onPress={() => handleCopyNumber(item.name, number)}
                  >
                    <Ionicons name="copy-outline" size={20} color="#2563EB" />
                  </Pressable>
                )}

                {/* Link to Survey Button */}
                <Pressable 
                  style={[styles.iconButton, styles.selectButton]} 
                  onPress={() => handleSelectContact(item)}
                >
                  <Ionicons name="link-outline" size={20} color="#10B981" />
                </Pressable>
              </View>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
  },
  loadingText: {
    marginTop: 12,
    color: '#64748B',
    fontSize: 16,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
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
  counterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginVertical: 12,
    paddingHorizontal: 4,
  },
  counterText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#64748B',
  },
  permissionBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  permissionBadgeText: {
    fontSize: 10,
    color: '#D97706',
    fontWeight: 'bold',
  },
  contactCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginVertical: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.01,
    shadowRadius: 2,
    elevation: 1,
  },
  avatarCircle: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 18,
  },
  contactDetails: {
    flex: 1,
  },
  contactName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  contactPhone: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  noPhone: {
    color: '#EF4444',
    fontStyle: 'italic',
  },
  actionGroup: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  iconButton: {
    padding: 10,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
    marginLeft: 6,
  },
  selectButton: {
    backgroundColor: '#D1FAE5',
  },
  emptyState: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 80,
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
});