import React, { useState } from 'react';
import {
  ActivityIndicator, Dimensions, KeyboardAvoidingView, Platform, Pressable, ScrollView,
  StatusBar, StyleSheet, Text, TextInput, TextInputProps, View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Svg, { Circle, Defs, RadialGradient, Rect, Stop } from 'react-native-svg';
import {
  useFonts, Lexend_400Regular, Lexend_600SemiBold, Lexend_700Bold,
} from '@expo-google-fonts/lexend';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import { useAuthActions } from '../hooks/useAuthActions';
import type { AuthStackParamList } from '../navigation/AuthNavigator';

// The Figma frame is 237 x 505. s() scales those values to the phone.
const { width, height } = Dimensions.get('window');
const k = Math.min(width / 237, height / 505);
const s = (n: number) => Math.round(n * k);

const glows = [
  { id: 'peach', color: '#FFE6CC', x: 5, y: 5, r: 95 },
  { id: 'green', color: '#CDF5DA', x: 5, y: 95, r: 100 },
  { id: 'yellow', color: '#FBF5B0', x: 190, y: 0, r: 100 },
  { id: 'blue', color: '#D3E4FF', x: 237, y: 75, r: 95 },
];


function Background() {
  return (
    <Svg
      style={StyleSheet.absoluteFill}
      pointerEvents="none"
      width="100%"
      height="100%"
    >
      <Defs>
        <RadialGradient id="greenGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor="#C9F5D9" stopOpacity="0.85" />
          <Stop offset="65%" stopColor="#DDF9E8" stopOpacity="0.4" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient id="yellowGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor="#FFF5B8" stopOpacity="0.8" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient id="blueGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor="#D5EAFE" stopOpacity="0.8" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>

        <RadialGradient id="pinkGlow" cx="50%" cy="50%" r="50%">
          <Stop offset="0%" stopColor="#FCE2EF" stopOpacity="0.5" />
          <Stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
        </RadialGradient>
      </Defs>

      <Rect width="100%" height="100%" fill="#FFFFFF" />

      {/* Soft pastel background */}
      <Circle cx="5%" cy="15%" r="42%" fill="url(#greenGlow)" />
      <Circle cx="95%" cy="8%" r="38%" fill="url(#yellowGlow)" />
      <Circle cx="100%" cy="38%" r="35%" fill="url(#blueGlow)" />
      <Circle cx="5%" cy="48%" r="35%" fill="url(#pinkGlow)" />

      {/* Small decorative dots */}
      <Circle cx="30%" cy="9%" r="2.5" fill="#F2E338" />
      <Circle cx="70%" cy="9%" r="2.5" fill="#63C7E6" />
      <Circle cx="75%" cy="24%" r="1.5" fill="#A58CEB" />
      <Circle cx="20%" cy="42%" r="2" fill="#F3C5DC" />
    </Svg>
  );
}


type FieldProps = TextInputProps & {
  label: string;
  icon: keyof typeof Ionicons.glyphMap;
};

function Field({ label, icon, ...rest }: FieldProps) {
  return (
    <View>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.inputBox}>
        <Ionicons name={icon} size={s(13)} color="#A38EE0" />
        <TextInput
          style={styles.input}
          placeholderTextColor="#A38EE0"
          autoCapitalize="none"
          autoCorrect={false}
          accessibilityLabel={label}
          {...rest}
        />
      </View>
    </View>
  );
}

export default function LoginScreen() {
  const [fontsLoaded] = useFonts({ Lexend_400Regular, Lexend_600SemiBold, Lexend_700Bold });
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const { login, loading, error } = useAuthActions();
  const navigation = useNavigation<NativeStackNavigationProp<AuthStackParamList>>();

  const handleLogin = async () => {
    setMessage('');
    if (!email.trim() || !password) {
      setMessage('Please enter your email and password');
      return;
    }

    try {
      const response = await login(email.trim(), password);
      // Save response.access_token with tokenStorage, then update AuthContext.
      console.log('Login successful:', response.user);
    } catch (err) {
      console.log('Request failed:', err);
    }
  };

  if (!fontsLoaded) return null;

  return (
    <View style={styles.screen}>
      <StatusBar barStyle="dark-content" translucent backgroundColor="transparent" />
      <Background />

      <KeyboardAvoidingView
        style={styles.screen}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.scroll}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          bounces={false}
        >
          <View style={styles.header}>
            <Text style={styles.heading}>Welcome Back</Text>
            <Text style={styles.tagline}>It’s time to be productive</Text>
          </View>

          <View style={styles.card}>
            <View style={styles.formHeader}>
              <View style={styles.iconCircle}>
                <Ionicons name="log-in-outline" size={s(14)} color="#5F33E1" />
              </View>
              <View>
                <Text style={styles.formTitle}>Log In</Text>
                <Text style={styles.formSubtitle}>Enter Your Credentials to continue</Text>
              </View>
            </View>

            <View style={styles.divider} />

            <View style={styles.fields}>
              <Field
                label="Email"
                icon="person"
                placeholder="Email Address"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
              />
              <Field
                label="Password"
                icon="lock-closed-outline"
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />
            </View>

            {message || error ? <Text style={styles.error}>{message || error}</Text> : null}

            <Pressable
              style={({ pressed }) => [styles.button, pressed && { opacity: 0.85 }]}
              onPress={handleLogin}
              disabled={loading}
              accessibilityRole="button"
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <>
                  <Text style={styles.buttonText}>Let’s Start</Text>
                  <View style={styles.arrow}>
                    <View style={styles.arrowLine} />
                    <Ionicons name="play" size={s(10)} color="#FFFFFF" />
                  </View>
                </>
              )}
            </Pressable>

            {/* Not in the design: the way to switch screens */}
            <Text style={styles.switchText}>
              Don’t have an account?{' '}
              <Text style={styles.link} onPress={() => navigation.navigate('Register')}>
                Sign Up
              </Text>
            </Text>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  scroll: { flexGrow: 1 },
  header: { height: s(111), alignItems: 'center', paddingTop: s(39) },
  heading: { fontFamily: 'Lexend_700Bold', fontSize: s(19), color: '#000000' },
  tagline: { fontFamily: 'Lexend_600SemiBold', fontSize: s(10), color: '#46424F' },
  card: {
    flexGrow: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: s(32),
    borderTopRightRadius: s(32),
    paddingTop: s(22),
    paddingHorizontal: s(22),
    paddingBottom: s(16),
  },
  formHeader: { flexDirection: 'row', alignItems: 'center', gap: s(9) },
  iconCircle: {
    width: s(25), height: s(25), borderRadius: s(13),
    backgroundColor: '#B39DF0', alignItems: 'center', justifyContent: 'center',
  },
  formTitle: { fontFamily: 'Lexend_700Bold', fontSize: s(15), color: '#000000' },
  formSubtitle: { fontFamily: 'Lexend_600SemiBold', fontSize: s(8), color: '#46424F' },
  divider: { height: 1, backgroundColor: '#6F6F6F', marginTop: s(13) },
  fields: { paddingHorizontal: s(11), paddingTop: s(40), gap: s(9) },
  label: {
    fontFamily: 'Lexend_600SemiBold', fontSize: s(9.5),
    color: '#000000', marginBottom: s(7),
  },
  inputBox: {
    flexDirection: 'row', alignItems: 'center', gap: s(8),
    height: s(26), paddingHorizontal: s(10),
    borderRadius: s(6), borderWidth: 1.5,
    borderColor: '#A992F5', backgroundColor: '#D9CCFF',
  },
  input: {
    flex: 1, padding: 0,
    fontFamily: 'Lexend_600SemiBold', fontSize: s(9), color: '#000000',
  },
  error: {
    fontFamily: 'Lexend_400Regular', fontSize: s(8), color: '#CE2424',
    textAlign: 'center', marginTop: s(8),
  },
  button: {
    height: s(31), marginTop: s(42), borderRadius: s(8),
    backgroundColor: '#5F33E1', alignItems: 'center', justifyContent: 'center',
    shadowColor: '#5F33E1', shadowOpacity: 0.4, shadowRadius: s(9),
    shadowOffset: { width: 0, height: s(6) }, elevation: 8,
  },
  buttonText: { fontFamily: 'Lexend_600SemiBold', fontSize: s(11.5), color: '#FFFFFF' },
  arrow: { position: 'absolute', right: s(16), flexDirection: 'row', alignItems: 'center' },
  arrowLine: { width: s(5), height: s(1.5), backgroundColor: '#FFFFFF', marginRight: -1 },
  switchText: {
    fontFamily: 'Lexend_400Regular', fontSize: s(8), color: '#77737F',
    textAlign: 'center', marginTop: 'auto', paddingTop: s(18),
  },
  link: { fontFamily: 'Lexend_600SemiBold', color: '#5F33E1' },
});