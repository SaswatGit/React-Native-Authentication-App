
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
} from 'react-native';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut,
} from 'firebase/auth';

import { auth, googleAuthProvider } from '../FirebaseConfigWeb';
import { SafeAreaView } from 'react-native-safe-area-context';
import GoogleSignInButton from '../components/GoogleSigninButton';
import { router } from 'expo-router';

const LoginScreen = () => {
  const [error, setError] = useState('');

  const isValidDomain = (email) => {
    return /^[^\s@]+@hbplus\.fit$/i.test(email?.trim() || '');
  };

  const loginWithGoogle = async () => {
    try {
      setError('');

      const result = await signInWithPopup(auth, googleAuthProvider);
      const user = result.user;

      if (!isValidDomain(user.email)) {
        await signOut(auth);
        setError('Access restricted! Please sign in using your official @hbplus.fit email address.');
        return;
      }

      router.replace('/dashboard');

    } catch (error) {
      console.log('Google signin error:', error);

      setError('Unable to sign in. Please try again.');
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        if (!isValidDomain(user.email)) {
          await signOut(auth);
          setError('Access restricted! Only @hbplus.fit accounts are authorized.');
        } else {
          router.replace('/dashboard');
        }
      }
    });

    return unsubscribe;
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>

        <Text style={styles.appName}>UserAuth</Text>

        <Text style={styles.title}>Welcome Back</Text>

        <Text style={styles.subtitle}>
          Sign in to access your account and
          continue to your dashboard.
        </Text>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>
            Sign in to your account
          </Text>

          <Text style={styles.cardDescription}>
            Use your official organization account
            to securely access the platform.
          </Text>

          <GoogleSignInButton onPress={loginWithGoogle} />

          {error ? (
            <View style={styles.errorContainer}>
              <Text style={styles.errorText}>{error}</Text>
            </View>
          ) : null}

          <View style={styles.domainContainer}>
            <Text style={styles.domainLabel}>
              Authorized email domain
            </Text>

            <Text style={styles.domainText}>
              @hbplus.fit
            </Text>
          </View>
        </View>

        <Text style={styles.footer}>
          Secure access for authorized organization members
        </Text>

      </View>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FB',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },

  content: {
    width: '100%',
    maxWidth: 440,
    alignItems: 'center',
  },

  appName: {
    fontSize: 26,
    fontWeight: '800',
    color: '#2563EB',
    marginBottom: 28,
  },

  title: {
    fontSize: 30,
    fontWeight: '700',
    color: '#172033',
    marginBottom: 10,
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 22,
    marginBottom: 32,
    maxWidth: 340,
  },

  card: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 28,
    borderWidth: 1,
    borderColor: '#E8ECF3',
    elevation: 2,
    shadowColor: '#000000',
    shadowOpacity: 0.04,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },

  cardTitle: {
    fontSize: 21,
    fontWeight: '700',
    color: '#172033',
    marginBottom: 10,
  },

  cardDescription: {
    fontSize: 14,
    color: '#64748B',
    lineHeight: 22,
    marginBottom: 26,
  },

  errorContainer: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1,
    borderColor: '#FECACA',
    borderRadius: 8,
    padding: 12,
    marginTop: 16,
  },

  errorText: {
    color: '#DC2626',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },

  domainContainer: {
    marginTop: 28,
    paddingTop: 20,
    borderTopWidth: 1,
    borderTopColor: '#E8ECF3',
    alignItems: 'center',
  },

  domainLabel: {
    fontSize: 12,
    color: '#94A3B8',
    marginBottom: 7,
  },

  domainText: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2563EB',
  },

  footer: {
    marginTop: 28,
    fontSize: 12,
    color: '#94A3B8',
    textAlign: 'center',
  },
});

export default LoginScreen;
