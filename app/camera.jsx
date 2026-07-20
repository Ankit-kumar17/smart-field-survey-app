import React, { useState, useRef } from 'react';
import { StyleSheet, Text, View, Image, ActivityIndicator, Alert, Pressable } from 'react-native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { router } from 'expo-router';
import { useSurveys } from '../context/SurveyContext';
import { Ionicons } from '@expo/vector-icons';
import PrimaryButton from '../components/PrimaryButton';

export default function CameraScreen() {
  // 1. Hook to manage Camera Permissions. 
  // permission: PermissionResponse object | null
  // requestPermission: Function to request camera access
  const [permission, requestPermission] = useCameraPermissions();
  
  // 2. States for captured photo details
  const [photoUri, setPhotoUri] = useState(null);
  const [photoTime, setPhotoTime] = useState(null);
  const [isCapturing, setIsCapturing] = useState(false);

  // 3. Reference to CameraView to invoke capture methods
  const cameraRef = useRef(null);

  // 4. Access the global context to link the photo to the active survey draft
  const { updateCurrentSurvey } = useSurveys();

  // If permission is still checking, display a loading spinner
  if (!permission) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>Initializing camera module...</Text>
      </View>
    );
  }

  // If permission is denied or not granted, display instructions and a request button
  if (!permission.granted) {
    return (
      <View style={styles.permissionContainer}>
        <Ionicons name="camera-outline" size={80} color="#64748B" />
        <Text style={styles.permissionTitle}>Camera Permission Required</Text>
        <Text style={styles.permissionSubtitle}>
          We need access to your camera to take inspection site photos.
        </Text>
        <PrimaryButton
          title="Grant Permission"
          onPress={requestPermission}
          type="primary"
          style={styles.permissionBtn}
        />
        <Pressable style={styles.backLink} onPress={() => router.back()}>
          <Text style={styles.backLinkText}>Go Back</Text>
        </Pressable>
      </View>
    );
  }

  // Action: Take a photo
  const handleCapture = async () => {
    if (cameraRef.current && !isCapturing) {
      try {
        setIsCapturing(true);
        // Options like quality: 0.8 helps to compress size for performance
        const options = { quality: 0.85, skipProcessing: false };
        const photo = await cameraRef.current.takePictureAsync(options);
        
        // Record capture timestamp
        const timestamp = new Date().toLocaleString();
        
        setPhotoUri(photo.uri);
        setPhotoTime(timestamp);
      } catch (error) {
        console.error("Failed to take photo: ", error);
        Alert.alert("Capture Error", "Failed to capture image. Please try again.");
      } finally {
        setIsCapturing(false);
      }
    }
  };

  // Action: Link photo to current active survey draft and go back
  const handleLinkToSurvey = () => {
    updateCurrentSurvey({
      photoUri: photoUri,
      photoTime: photoTime
    });
    Alert.alert("Success", "Photo attached to active survey draft!", [
      { text: "OK", onPress: () => router.navigate('/(tabs)/survey') }
    ]);
  };

  // Action: Delete the photo with confirmation alert
  const handleDeletePhoto = () => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to discard this photo?",
      [
        { text: "Cancel", style: "cancel" },
        { 
          text: "Discard", 
          style: "destructive", 
          onPress: () => {
            setPhotoUri(null);
            setPhotoTime(null);
          } 
        }
      ]
    );
  };

  // Render Preview state if photo has been taken
  if (photoUri) {
    return (
      <View style={styles.previewContainer}>
        {/* Full screen Image preview */}
        <Image source={{ uri: photoUri }} style={styles.previewImage} />
        
        {/* Top Overlay containing capture timestamp */}
        <View style={styles.timestampContainer}>
          <Ionicons name="time-outline" size={16} color="#FFFFFF" />
          <Text style={styles.timestampText}> Captured: {photoTime}</Text>
        </View>

        {/* Bottom actions row */}
        <View style={styles.previewActions}>
          <Pressable style={[styles.circleBtn, styles.deleteBtn]} onPress={handleDeletePhoto}>
            <Ionicons name="trash" size={24} color="#FFFFFF" />
            <Text style={styles.circleBtnText}>Delete</Text>
          </Pressable>

          <Pressable style={[styles.circleBtn, styles.retakeBtn]} onPress={() => { setPhotoUri(null); setPhotoTime(null); }}>
            <Ionicons name="refresh" size={24} color="#FFFFFF" />
            <Text style={styles.circleBtnText}>Retake</Text>
          </Pressable>

          <Pressable style={[styles.circleBtn, styles.linkBtn]} onPress={handleLinkToSurvey}>
            <Ionicons name="checkmark" size={24} color="#FFFFFF" />
            <Text style={styles.circleBtnText}>Attach</Text>
          </Pressable>
        </View>
      </View>
    );
  }

  // Render active Camera view
  return (
    <View style={styles.cameraContainer}>
      <CameraView style={styles.camera} ref={cameraRef}>
        {/* Overlay controls */}
        <View style={styles.cameraHeader}>
          <Pressable style={styles.iconButton} onPress={() => router.back()}>
            <Ionicons name="close" size={28} color="#FFFFFF" />
          </Pressable>
          <Text style={styles.headerTitle}>Inspection Camera</Text>
          <View style={{ width: 28 }} /> {/* Balancer */}
        </View>

        {/* Bottom capture control overlay */}
        <View style={styles.captureContainer}>
          {isCapturing ? (
            <ActivityIndicator size="large" color="#FFFFFF" />
          ) : (
            <Pressable style={styles.captureOuterButton} onPress={handleCapture}>
              <View style={styles.captureInnerButton} />
            </Pressable>
          )}
        </View>
      </CameraView>
    </View>
  );
}

const styles = StyleSheet.create({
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
  cameraContainer: {
    flex: 1,
    backgroundColor: '#000000',
  },
  camera: {
    flex: 1,
    justifyContent: 'space-between',
  },
  cameraHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 50,
    paddingHorizontal: 20,
    backgroundColor: 'rgba(0,0,0,0.4)',
  },
  iconButton: {
    padding: 4,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  captureContainer: {
    backgroundColor: 'rgba(0,0,0,0.4)',
    paddingVertical: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureOuterButton: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 4,
    borderColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },
  captureInnerButton: {
    width: 62,
    height: 62,
    borderRadius: 31,
    backgroundColor: '#FFFFFF',
  },
  previewContainer: {
    flex: 1,
    backgroundColor: '#000000',
    justifyContent: 'space-between',
  },
  previewImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    resizeMode: 'cover',
  },
  timestampContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    marginTop: 60,
    backgroundColor: 'rgba(0, 0, 0, 0.6)',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
  },
  timestampText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '500',
  },
  previewActions: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    backgroundColor: 'rgba(0, 0, 0, 0.7)',
    paddingVertical: 25,
    paddingHorizontal: 10,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
  },
  circleBtn: {
    alignItems: 'center',
    justifyContent: 'center',
    width: 70,
    height: 70,
    borderRadius: 35,
  },
  circleBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    marginTop: 4,
    fontWeight: '600',
  },
  deleteBtn: {
    backgroundColor: '#EF4444',
  },
  retakeBtn: {
    backgroundColor: '#475569',
  },
  linkBtn: {
    backgroundColor: '#10B981',
  },
});