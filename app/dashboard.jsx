
import { router } from 'expo-router';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';
import { auth } from '../FirebaseConfigWeb';

const DashboardScreen = () => {
  const [user, setUser] = useState(null);

  useEffect(()=>{
    onAuthStateChanged(auth, user=>{
      if(user){
        setUser(user);
      }else{
        router.replace("/");
      }
    })
  }, []);
  

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>

        <View style={styles.header}>
          <Text style={styles.appName}>UserAuth</Text>

          <TouchableOpacity style={styles.logoutButton} onPress={()=> signOut(auth)}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.welcomeSection}>
          <Text style={styles.welcomeTitle}>
            Welcome, {user?.displayName}!
          </Text>

          <Text style={styles.subtitle}>
            You have successfully accessed your dashboard.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>Account Information</Text>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{user?.displayName}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Email</Text>
            <Text style={styles.value}>{user?.email}</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Role</Text>
            <Text style={styles.value}>User</Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.label}>Status</Text>

            <View style={styles.statusBadge}>
              <Text style={styles.statusText}>Active</Text>
            </View>
          </View>
        </View>

        <View style={styles.statusCard}>
          <Text style={styles.statusTitle}>
            Authentication Successful
          </Text>

          <Text style={styles.statusDescription}>
            Your account has been successfully verified.
            You can now access the application.
          </Text>
        </View>

        <Text style={styles.footer}>
          © 2026 UserAuth. All rights reserved.
        </Text>

      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
  },

  content: {
    width: '100%',
    maxWidth: 900,
    alignSelf: 'center',
    padding: 24,
    flexGrow: 1,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },

  appName: {
    fontSize: 25,
    fontWeight: '800',
    color: '#2563EB',
  },

  logoutButton: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 8,
  },

  logoutText: {
    color: '#DC2626',
    fontSize: 14,
    fontWeight: '600',
  },

  welcomeSection: {
    marginTop: 40,
    marginBottom: 28,
  },

  welcomeTitle: {
    fontSize: 28,
    fontWeight: '700',
    color: '#172033',
    marginBottom: 10,
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 22,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E8ECF3',
  },

  cardTitle: {
    fontSize: 19,
    fontWeight: '700',
    color: '#172033',
    marginBottom: 20,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 10,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },

  label: {
    fontSize: 14,
    color: '#64748B',
  },

  value: {
    fontSize: 14,
    fontWeight: '600',
    color: '#172033',
  },

  statusBadge: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 20,
  },

  statusText: {
    color: '#15803D',
    fontSize: 12,
    fontWeight: '600',
  },

  statusCard: {
    backgroundColor: '#EFF6FF',
    padding: 22,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#BFDBFE',
    marginTop: 24,
  },

  statusTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#1D4ED8',
    marginBottom: 8,
  },

  statusDescription: {
    fontSize: 13,
    color: '#475569',
    lineHeight: 21,
  },

  footer: {
    textAlign: 'center',
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 35,
    marginBottom: 15,
  },
});

export default DashboardScreen;
