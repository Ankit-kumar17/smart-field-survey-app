import { DarkTheme, DefaultTheme, ThemeProvider } from '@react-navigation/native';
import { Drawer } from 'expo-router/drawer';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';
import { View, Text, StyleSheet, Image } from 'react-native';
import { DrawerContentScrollView, DrawerItem } from '@react-navigation/drawer';
import { router, usePathname } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import { useColorScheme } from '@/hooks/use-color-scheme';
import { SurveyProvider, useSurveys } from '../context/SurveyContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

// Custom Drawer Content to display student details and navigation links
function CustomDrawerContent(props: any) {
  const pathname = usePathname();
  const { profilePhoto } = useSurveys();

  // Helper to determine if a route is currently active
  const isActive = (path: string) => {
    if (path === '/(tabs)') {
      return pathname === '/(tabs)' || pathname === '/' || pathname === '/(tabs)/index';
    }
    return pathname === path || pathname.startsWith(path + '/');
  };

  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.drawerContainer}>
      {/* Student Details Header */}
      <View style={styles.header}>
        <View style={styles.avatar}>
          {profilePhoto ? (
            <Image source={{ uri: profilePhoto }} style={styles.avatarImage} />
          ) : (
            <Text style={styles.avatarText}>AK</Text>
          )}
        </View>
        <View style={styles.headerTextContainer}>
          <Text style={styles.studentName}>Ankit Kumar</Text>
          <Text style={styles.studentRoll}>Roll No: 2026CS88</Text>
          <Text style={styles.studentClass}>React Native Assignment</Text>
        </View>
      </View>

      {/* Custom Drawer Links */}
      <View style={styles.itemsContainer}>
        <DrawerItem
          label="Dashboard"
          icon={({ color, size }) => (
            <Ionicons name={isActive('/(tabs)') ? "grid" : "grid-outline"} size={size} color={color} />
          )}
          focused={isActive('/(tabs)')}
          activeTintColor="#2563EB"
          inactiveTintColor="#475569"
          labelStyle={styles.drawerLabel}
          onPress={() => router.navigate('/(tabs)')}
        />

        <DrawerItem
          label="New Survey"
          icon={({ color, size }) => (
            <Ionicons name={isActive('/(tabs)/survey') ? "document-text" : "document-text-outline"} size={size} color={color} />
          )}
          focused={isActive('/(tabs)/survey')}
          activeTintColor="#2563EB"
          inactiveTintColor="#475569"
          labelStyle={styles.drawerLabel}
          onPress={() => router.navigate('/(tabs)/survey')}
        />

        <DrawerItem
          label="Camera Inspection"
          icon={({ color, size }) => (
            <Ionicons name={isActive('/camera') ? "camera" : "camera-outline"} size={size} color={color} />
          )}
          focused={isActive('/camera')}
          activeTintColor="#2563EB"
          inactiveTintColor="#475569"
          labelStyle={styles.drawerLabel}
          onPress={() => router.navigate('/camera')}
        />

        <DrawerItem
          label="Contacts API"
          icon={({ color, size }) => (
            <Ionicons name={isActive('/contacts') ? "people" : "people-outline"} size={size} color={color} />
          )}
          focused={isActive('/contacts')}
          activeTintColor="#2563EB"
          inactiveTintColor="#475569"
          labelStyle={styles.drawerLabel}
          onPress={() => router.navigate('/contacts')}
        />

        <DrawerItem
          label="Location Tracker"
          icon={({ color, size }) => (
            <Ionicons name={isActive('/location') ? "location" : "location-outline"} size={size} color={color} />
          )}
          focused={isActive('/location')}
          activeTintColor="#2563EB"
          inactiveTintColor="#475569"
          labelStyle={styles.drawerLabel}
          onPress={() => router.navigate('/location')}
        />

        <DrawerItem
          label="Clipboard & Notes"
          icon={({ color, size }) => (
            <Ionicons name={isActive('/clipboard') ? "clipboard" : "clipboard-outline"} size={size} color={color} />
          )}
          focused={isActive('/clipboard')}
          activeTintColor="#2563EB"
          inactiveTintColor="#475569"
          labelStyle={styles.drawerLabel}
          onPress={() => router.navigate('/clipboard')}
        />

        <DrawerItem
          label="Settings"
          icon={({ color, size }) => (
            <Ionicons name={isActive('/settings') ? "settings" : "settings-outline"} size={size} color={color} />
          )}
          focused={isActive('/settings')}
          activeTintColor="#2563EB"
          inactiveTintColor="#475569"
          labelStyle={styles.drawerLabel}
          onPress={() => router.navigate('/settings')}
        />
      </View>
    </DrawerContentScrollView>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SurveyProvider>
        <ThemeProvider value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}>
          <Drawer
            drawerContent={(props) => <CustomDrawerContent {...props} />}
            screenOptions={{
              headerStyle: { backgroundColor: '#2563EB' },
              headerTintColor: '#FFFFFF',
              headerTitleStyle: { fontWeight: 'bold', fontSize: 18 },
              drawerStyle: { width: 280 },
              // Hide automatic drawer listing since we render custom DrawerItems manually
              drawerItemStyle: { display: 'none' },
            }}
          >
            {/* Define drawer screens corresponding to the file system routes */}
            <Drawer.Screen
              name="(tabs)"
              options={{
                title: 'Smart Field Survey',
              }}
            />
            <Drawer.Screen
              name="camera"
              options={{
                title: 'Camera Inspection',
              }}
            />
            <Drawer.Screen
              name="contacts"
              options={{
                title: 'Select Contact',
              }}
            />
            <Drawer.Screen
              name="location"
              options={{
                title: 'Location Tracker',
              }}
            />
            <Drawer.Screen
              name="clipboard"
              options={{
                title: 'Clipboard Manager',
              }}
            />
            <Drawer.Screen
              name="settings"
              options={{
                title: 'App Settings',
              }}
            />
            <Drawer.Screen
              name="preview"
              options={{
                title: 'Survey Preview',
              }}
            />
            <Drawer.Screen
              name="modal"
              options={{
                title: 'Modal Info',
              }}
            />
          </Drawer>
          <StatusBar style="auto" />
        </ThemeProvider>
      </SurveyProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  drawerContainer: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    backgroundColor: '#2563EB',
    paddingVertical: 30,
    paddingHorizontal: 20,
    alignItems: 'center',
    borderBottomLeftRadius: 15,
    borderBottomRightRadius: 15,
    marginBottom: 10,
  },
  avatar: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  avatarText: {
    color: '#2563EB',
    fontSize: 24,
    fontWeight: 'bold',
  },
  avatarImage: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
  },
  headerTextContainer: {
    alignItems: 'center',
  },
  studentName: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  studentRoll: {
    color: '#E0F2FE',
    fontSize: 13,
    marginTop: 2,
  },
  studentClass: {
    color: '#93C5FD',
    fontSize: 11,
    marginTop: 4,
    fontWeight: '500',
  },
  itemsContainer: {
    paddingHorizontal: 8,
  },
  drawerLabel: {
    fontSize: 15,
    fontWeight: '500',
    marginLeft: -10,
  },
});
