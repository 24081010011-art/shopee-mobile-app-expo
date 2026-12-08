import React, { useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function LoginScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    // Cek input kosong
    if (
      username.trim() === '' ||
      password.trim() === ''
    ) {
      Alert.alert(
        'Login',
        'Username dan password wajib diisi.'
      );
      return;
    }

    try {
      setLoading(true);

      // Kirim username dan password ke PHP API
      const response = await fetch(
        'http://192.168.1.40/shopee-api/login.php',
        {
          method: 'POST',

          headers: {
            'Content-Type': 'application/json',
          },

          body: JSON.stringify({
            username: username.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      // Jika login berhasil
      if (data.success) {
        await AsyncStorage.setItem(
          'user',
          JSON.stringify(data.user)
        );

        Alert.alert(
          'Login Berhasil',
          `Selamat datang, ${data.user.username}!`,
          [
            {
              text: 'OK',
              onPress: () => {
                navigation.replace('MainTabs');
              },
            },
          ]
        );
      } else {
        // Jika username/password salah
        Alert.alert(
          'Login Gagal',
          data.message
        );
      }
    } catch (error) {
      console.log('Login error:', error);

      Alert.alert(
        'Koneksi Gagal',
        'Tidak dapat terhubung ke server. Pastikan Laragon aktif dan HP terhubung ke Wi-Fi yang sama dengan laptop.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={
        Platform.OS === 'ios'
          ? 'padding'
          : 'height'
      }
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.form}>

          {/* LOGO */}
          <View style={styles.logoContainer}>
            <Ionicons
              name="bag-handle"
              size={55}
              color="#EE4D2D"
            />

            <Text style={styles.logo}>
              Shopee
            </Text>
          </View>

          <Text style={styles.subtitle}>
            Login untuk melanjutkan
          </Text>

          {/* USERNAME */}
          <TextInput
            style={styles.input}
            placeholder="Username / Email"
            placeholderTextColor="#999999"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
          />

          {/* PASSWORD */}
          <TextInput
            style={styles.input}
            placeholder="Password"
            placeholderTextColor="#999999"
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            autoCapitalize="none"
            returnKeyType="done"
          />

          {/* LOGIN */}
          <Pressable
            onPress={handleLogin}
            disabled={loading}
            style={({ pressed }) => [
              styles.button,
              pressed && styles.buttonPressed,
              loading && styles.buttonDisabled,
            ]}
          >
            <Text style={styles.buttonText}>
              {loading ? 'MEMPROSES...' : 'LOG IN'}
            </Text>
          </Pressable>

          {/* REGISTER */}
          <Pressable
            onPress={() =>
              navigation.navigate('Register')
            }
            style={styles.registerButton}
          >
            <Text style={styles.registerText}>
              Belum punya akun? Daftar
            </Text>
          </Pressable>

        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  content: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 24,
  },

  form: {
    width: '100%',
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 10,
  },

  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#EE4D2D',
    marginTop: 5,
  },

  subtitle: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 14,
    marginBottom: 30,
  },

  input: {
    height: 50,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 5,
    paddingHorizontal: 15,
    fontSize: 15,
    marginBottom: 14,
    backgroundColor: '#FFFFFF',
  },

  button: {
    height: 50,
    backgroundColor: '#EE4D2D',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 5,
    marginTop: 5,
  },

  buttonPressed: {
    opacity: 0.75,
  },

  buttonDisabled: {
    opacity: 0.6,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  registerButton: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  registerText: {
    color: '#EE4D2D',
    fontSize: 14,
  },
});