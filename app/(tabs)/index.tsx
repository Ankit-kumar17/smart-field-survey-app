import React from 'react';
import { View, Text, StyleSheet, ScrollView, Pressable, Image } from 'react-native';
import { useSurveys } from '../../context/SurveyContext';
import { router } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function DashboardScreen() {
  const { surveys, profilePhoto } = useSurveys();

  // Get current date in YYYY-MM-DD format
  const todayStr = new Date().toISOString().split('T')[0];

  // Calculate today's surveys
  const todaySurveysCount = surveys.filter((s) => s.date === todayStr).length;

  // Get 3 most recent surveys
  const recentSurveys = surveys.slice(0, 3);

  // Helper for priority color badge
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'High':
        return '#EF4444';
      case 'Medium':
        return '#F59E0B';
      default:
        return '#10B981';
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      {/* Custom App Header / Welcome Section */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View>
            <Text style={styles.welcomeText}>Welcome Back,</Text>
            <Text style={styles.studentName}>Ankit Kumar</Text>
          </View>
          <Pressable style={styles.profileBtn} onPress={() => router.push('/(tabs)/profile')}>
            {profilePhoto ? (
              <Image source={{ uri: profilePhoto }} style={styles.profileBtnImage} />
            ) : (
              <Text style={styles.profileBtnText}>AK</Text>
            )}
          </Pressable>
        </View>

        {/* Student Details Card nested inside Header */}
        <View style={styles.studentCard}>
          <Text style={styles.studentDetailsTitle}>STUDENT DETAILS</Text>
          <View style={styles.studentDetailRow}>
            <Ionicons name="card-outline" size={16} color="#E2E8F0" />
            <Text style={styles.studentDetailText}>Roll No: 2026CS88</Text>
          </View>
          <View style={styles.studentDetailRow}>
            <Ionicons name="book-outline" size={16} color="#E2E8F0" />
            <Text style={styles.studentDetailText}>React Native Development</Text>
          </View>
        </View>
      </View>

      {/* Today's Survey Count Card */}
      <View style={styles.countCard}>
        <View style={styles.countInfo}>
          <Text style={styles.countTitle}>Today{"'"}s Surveys</Text>
          <Text style={styles.countSubtitle}>Inspections logged today</Text>
        </View>
        <View style={styles.countCircle}>
          <Text style={styles.countNumber}>{todaySurveysCount}</Text>
        </View>
      </View>

      {/* Quick Action Cards Section */}
      <Text style={styles.sectionTitle}>Quick Actions</Text>
      <View style={styles.grid}>
        <Pressable 
          style={styles.actionCard} 
          onPress={() => router.push('/(tabs)/survey')}
        >
          <View style={[styles.iconCircle, { backgroundColor: '#DBEAFE' }]}>
            <Ionicons name="document-text" size={24} color="#2563EB" />
          </View>
          <Text style={styles.actionText}>New Survey</Text>
        </Pressable>

        <Pressable 
          style={styles.actionCard} 
          onPress={() => router.push('/camera')}
        >
          <View style={[styles.iconCircle, { backgroundColor: '#FEE2E2' }]}>
            <Ionicons name="camera" size={24} color="#EF4444" />
          </View>
          <Text style={styles.actionText}>Camera</Text>
        </Pressable>

        <Pressable 
          style={styles.actionCard} 
          onPress={() => router.push('/location')}
        >
          <View style={[styles.iconCircle, { backgroundColor: '#D1FAE5' }]}>
            <Ionicons name="location" size={24} color="#10B981" />
          </View>
          <Text style={styles.actionText}>Location</Text>
        </Pressable>

        <Pressable 
          style={styles.actionCard} 
          onPress={() => router.push('/contacts')}
        >
          <View style={[styles.iconCircle, { backgroundColor: '#F3E8FF' }]}>
            <Ionicons name="people" size={24} color="#8B5CF6" />
          </View>
          <Text style={styles.actionText}>Contacts</Text>
        </Pressable>
      </View>

      {/* Recent Survey Summary Section */}
      <View style={styles.recentSection}>
        <View style={styles.recentHeader}>
          <Text style={styles.sectionTitle}>Recent Surveys</Text>
          <Pressable onPress={() => router.push('/(tabs)/history')}>
            <Text style={styles.viewAllText}>View All</Text>
          </Pressable>
        </View>

        {recentSurveys.length === 0 ? (
          <View style={styles.emptyRecent}>
            <Ionicons name="document-outline" size={40} color="#94A3B8" />
            <Text style={styles.emptyRecentText}>No surveys submitted yet.</Text>
          </View>
        ) : (
          recentSurveys.map((survey) => (
            <Pressable
              key={survey.id}
              style={styles.recentCard}
              onPress={() => router.push('/(tabs)/history')}
            >
              <View style={styles.recentCardInfo}>
                <Text style={styles.recentSiteName} numberOfLines={1}>
                  {survey.siteName}
                </Text>
                <Text style={styles.recentClientName} numberOfLines={1}>
                  {survey.clientName}
                </Text>
                <Text style={styles.recentDate}>{survey.date}</Text>
              </View>
              <View style={[styles.recentPriorityBadge, { backgroundColor: getPriorityColor(survey.priority) + '20' }]}>
                <Text style={[styles.recentPriorityText, { color: getPriorityColor(survey.priority) }]}>
                  {survey.priority}
                </Text>
              </View>
            </Pressable>
          ))
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8FAFC', // slate-50
  },
  contentContainer: {
    paddingBottom: 30,
  },
  header: {
    backgroundColor: '#2563EB', // blue-600
    paddingTop: 30,
    paddingHorizontal: 20,
    paddingBottom: 25,
    borderBottomLeftRadius: 24,
    borderBottomRightRadius: 24,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  welcomeText: {
    fontSize: 14,
    color: '#93C5FD', // blue-300
  },
  studentName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  profileBtn: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#FFFFFF',
  },
  profileBtnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  profileBtnImage: {
    width: 44,
    height: 44,
    borderRadius: 22,
  },
  studentCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 14,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.15)',
  },
  studentDetailsTitle: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#93C5FD',
    letterSpacing: 1,
    marginBottom: 8,
  },
  studentDetailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 6,
  },
  studentDetailText: {
    color: '#FFFFFF',
    fontSize: 13,
    marginLeft: 8,
  },
  countCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 20,
    marginTop: -20,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 10,
    elevation: 3,
  },
  countInfo: {
    flex: 1,
  },
  countTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  countSubtitle: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  countCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#EFF6FF',
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 2,
    borderColor: '#3B82F6',
  },
  countNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#1E293B',
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 12,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    paddingHorizontal: 15,
    justifyContent: 'space-between',
  },
  actionCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    width: '46%',
    padding: 18,
    marginHorizontal: '2%',
    marginVertical: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.03,
    shadowRadius: 4,
    elevation: 2,
  },
  iconCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 10,
  },
  actionText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
  },
  recentSection: {
    paddingHorizontal: 20,
    marginTop: 15,
  },
  recentHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingRight: 5,
  },
  viewAllText: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 13,
    marginTop: 20,
  },
  emptyRecent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 30,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#CBD5E1',
    marginTop: 8,
  },
  emptyRecentText: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 8,
  },
  recentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    marginVertical: 6,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.02,
    shadowRadius: 2,
    elevation: 1,
  },
  recentCardInfo: {
    flex: 1,
    marginRight: 10,
  },
  recentSiteName: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  recentClientName: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 2,
  },
  recentDate: {
    fontSize: 11,
    color: '#94A3B8',
    marginTop: 4,
  },
  recentPriorityBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  recentPriorityText: {
    fontSize: 12,
    fontWeight: '600',
  },
});
