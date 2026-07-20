import React, { useState, useEffect } from 'react';
import { StyleSheet, Text, View, ActivityIndicator, Alert, Pressable } from 'react-native';
import * as Location from 'expo-location';
import * as Clipboard from 'expo-clipboard';
import { router } from 'expo-router';
import { useSurveys } from '../context/SurveyContext';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';

export default function LocationScreen() {
  // 1. Hook and state for managing permissions and fetching status
  const [locationPermission, setLocationPermission] = useState(null);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);

  // 2. Fetch global context to attach the location to the draft survey
  const { updateCurrentSurvey } = useSurveys();

  // 3. Request permissions on component load
  useEffect(() => {
    (async () => {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setLocationPermission(status === 'granted');
      if (status === 'granted') {
        fetchLocation();
      }
    })();
  }, []);

  // Action: Fetch current GPS coordinates
  const fetchLocation = async () => {
    try {
      setLoading(true);
      // Accuracy.Balanced is faster and uses less battery than Accuracy.Highest
      const currentLoc = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      setLocation(currentLoc);
    } catch (error) {
      console.error("Error fetching location:", error);
      Alert.alert("Error", "Could not fetch current location. Make sure GPS is enabled.");
    } finally {
      setLoading(false);
    }
  };

  // Action: Copy coordinates text to Clipboard
  const handleCopyLocation = async () => {
    if (!location) {
      Alert.alert("Warning", "No location data available to copy.");
      return;
    }
    const { latitude, longitude, accuracy } = location.coords;
    const locationString = `Latitude: ${latitude.toFixed(6)}, Longitude: ${longitude.toFixed(6)} (Accuracy: ${accuracy.toFixed(1)}m)`;
    
    // Copy using Expo Clipboard
    await Clipboard.setStringAsync(locationString);
    Alert.alert("Clipboard Success", "Coordinates copied to clipboard!");
  };

  // Action: Attach coordinates to the survey draft and return
  const handleAttachLocation = () => {
    if (!location) {
      Alert.alert("Warning", "Fetch your location before attaching.");
      return;
    }
    updateCurrentSurvey({
      location: {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
        accuracy: location.coords.accuracy,
      }
    });
    Alert.alert("Attached", "Coordinates attached to survey successfully!", [
      { text: "OK", onPress: () => router.navigate('/(tabs)/survey') }
    ]);
  };

  // Render permission checking state
  if (locationPermission === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Checking location permissions...</Text>
      </View>
    );
  }

  // Render permission denied screen
  if (!locationPermission) {
    return (
      <View style={styles.permissionContainer}>
        <Ionicons name="location-outline" size={80} color="#64748B" />
        <Text style={styles.permissionTitle}>GPS Access Required</Text>
        <Text style={styles.permissionSubtitle}>
          We require GPS permission to pin the coordinates of your survey.
        </Text>
        <PrimaryButton
          title="Grant Permission"
          onPress={async () => {
            const { status } = await Location.requestForegroundPermissionsAsync();
            setLocationPermission(status === 'granted');
          }}
          type="primary"
          style={styles.permissionBtn}
        />
        <Pressable style={styles.backLink} onPress={() => router.back()}>
          <Text style={styles.backLinkText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Map Graphic Card */}
      <View style={styles.mapGraphicCard}>
        <View style={styles.radarRing}>
          <View style={styles.radarCore}>
            <Ionicons name="navigate" size={32} color="#FFFFFF" />
          </View>
        </View>
        <Text style={styles.radarText}>GPS Satellites Locked</Text>
      </View>

      {/* Coordinates Display Card */}
      <View style={styles.coordsCard}>
        <Text style={styles.cardHeader}>CURRENT COORDINATES</Text>
        
        {loading ? (
          <View style={styles.cardLoading}>
            <ActivityIndicator size="small" color="#2563EB" />
            <Text style={styles.fetchingText}>Pinging GPS location...</Text>
          </View>
        ) : location ? (
          <View>
            {/* Latitude Display */}
            <View style={styles.coordRow}>
              <View style={styles.coordLabelBlock}>
                <Text style={styles.coordLabel}>Latitude</Text>
                <Text style={styles.coordSubLabel}>North/South position</Text>
              </View>
              <Text style={styles.coordVal}>{location.coords.latitude.toFixed(6)}°</Text>
            </View>

            <View style={styles.divider} />

            {/* Longitude Display */}
            <View style={styles.coordRow}>
              <View style={styles.coordLabelBlock}>
                <Text style={styles.coordLabel}>Longitude</Text>
                <Text style={styles.coordSubLabel}>East/West position</Text>
              </View>
              <Text style={styles.coordVal}>{location.coords.longitude.toFixed(6)}°</Text>
            </View>

            <View style={styles.divider} />

            {/* Accuracy Display */}
            <View style={styles.coordRow}>
              <View style={styles.coordLabelBlock}>
                <Text style={styles.coordLabel}>Accuracy Radius</Text>
                <Text style={styles.coordSubLabel}>GPS error threshold</Text>
              </View>
              <View style={styles.accuracyBlock}>
                <Text style={styles.accuracyVal}>± {location.coords.accuracy.toFixed(1)} m</Text>
              </View>
            </View>
          </View>
        ) : (
          <Text style={styles.emptyText}>No location captured yet. Tap Refresh below.</Text>
        )}
      </View>

      {/* Control Buttons */}
      <View style={styles.controls}>
        <PrimaryButton
          title="Refresh GPS Coordinates"
          onPress={fetchLocation}
          type="secondary"
          loading={loading}
          style={styles.btn}
        />
        
        <View style={styles.rowControls}>
          <Pressable style={[styles.flexBtn, styles.copyBtn]} onPress={handleCopyLocation}>
            <Ionicons name="copy-outline" size={20} color="#2563EB" />
            <Text style={styles.copyBtnText}>Copy Data</Text>
          </Pressable>

          <Pressable style={[styles.flexBtn, styles.attachBtn]} onPress={handleAttachLocation}>
            <Ionicons name="checkmark-circle" size={20} color="#FFFFFF" />
            <Text style={styles.attachBtnText}>Attach Survey</Text>
          </Pressable>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    padding: 20,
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
  permissionContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 30,
    backgroundColor: '#F8FAFC',
  },
  permissionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1E293B',
    marginTop: 20,
    marginBottom: 8,
  },
  permissionSubtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 24,
    lineHeight: 20,
  },
  permissionBtn: {
    width: '100%',
  },
  backLink: {
    marginTop: 16,
  },
  backLinkText: {
    color: '#64748B',
    fontSize: 14,
    textDecorationLine: 'underline',
  },
  mapGraphicCard: {
    backgroundColor: '#1E293B', // dark slate-800
    borderRadius: 20,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
  },
  radarRing: {
    width: 90,
    height: 90,
    borderRadius: 45,
    backgroundColor: 'rgba(59, 130, 246, 0.15)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarCore: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  radarText: {
    color: '#94A3B8',
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 1,
    marginTop: 15,
    textTransform: 'uppercase',
  },
  coordsCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
    flex: 1,
  },
  cardHeader: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#94A3B8',
    letterSpacing: 1.5,
    marginBottom: 16,
  },
  cardLoading: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 40,
  },
  fetchingText: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 10,
  },
  coordRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 14,
  },
  coordLabelBlock: {
    flex: 1,
  },
  coordLabel: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  coordSubLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 2,
  },
  coordVal: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    fontFamily: 'monospace',
  },
  accuracyBlock: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DBEAFE',
  },
  accuracyVal: {
    color: '#2563EB',
    fontWeight: 'bold',
    fontSize: 14,
  },
  divider: {
    height: 1,
    backgroundColor: '#F1F5F9',
  },
  emptyText: {
    color: '#94A3B8',
    fontSize: 14,
    fontStyle: 'italic',
    textAlign: 'center',
    marginTop: 40,
  },
  controls: {
    marginTop: 20,
  },
  btn: {
    width: '100%',
    marginVertical: 6,
  },
  rowControls: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 6,
  },
  flexBtn: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 14,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  copyBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#3B82F6',
    marginRight: 6,
  },
  copyBtnText: {
    color: '#2563EB',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 15,
  },
  attachBtn: {
    backgroundColor: '#10B981',
    marginLeft: 6,
  },
  attachBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginLeft: 8,
    fontSize: 15,
  },
});