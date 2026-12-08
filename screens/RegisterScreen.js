import React, { useState } from 'react';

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

export default function RegisterScreen({ navigation }) {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    if (
      username.trim() === '' ||
      email.trim() === '' ||
      password.trim() === ''
    ) {
      Alert.alert(
        'Daftar',
        'Semua data wajib diisi.'
      );
      return;
    }

    try {
      setLoading(true);

      const response = await fetch(
        'http://192.168.1.40/shopee-api/register.php',
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            username: username.trim(),
            email: email.trim(),
            password: password,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        Alert.alert(
          'Pendaftaran Berhasil',
          'Akun berhasil dibuat. Silakan login.',
          [
            {
              text: 'OK',
              onPress: () => {
                navigation.replace('Login');
              },
            },
          ]
        );
      } else {
        Alert.alert(
          'Pendaftaran Gagal',
          data.message
        );
      }
    } catch (error) {
      console.log(
        'Register error:',
        error
      );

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

          {/* BACK */}
          <Pressable
            onPress={() => navigation.goBack()}
            style={styles.backButton}
          >
            <Ionicons
              name="arrow-back"
              size={24}
              color="#333333"
            />

            <Text style={styles.backText}>
              Kembali
            </Text>
          </Pressable>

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

          <Text style={styles.title}>
            Buat Akun
          </Text>

          <Text style={styles.subtitle}>
            Daftar untuk mulai berbelanja
          </Text>

          {/* USERNAME */}
          <TextInput
            style={styles.input}
            placeholder="Username"
            placeholderTextColor="#999999"
            value={username}
            onChangeText={setUsername}
            autoCapitalize="none"
            autoCorrect={false}
            returnKeyType="next"
          />

          {/* EMAIL */}
          <TextInput
            style={styles.input}
            placeholder="Email"
            placeholderTextColor="#999999"
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoCorrect={false}
            keyboardType="email-address"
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

          {/* REGISTER */}
          <Pressable
            onPress={handleRegister}
            disabled={loading}
            style={({ pressed }) => [
              styles.button,
              pressed &&
                styles.buttonPressed,
              loading &&
                styles.buttonDisabled,
            ]}
          >
            <Text style={styles.buttonText}>
              {loading
                ? 'MEMPROSES...'
                : 'DAFTAR'}
            </Text>
          </Pressable>

          {/* LOGIN */}
          <Pressable
            onPress={() =>
              navigation.replace('Login')
            }
            style={styles.loginButton}
          >
            <Text style={styles.loginText}>
              Sudah punya akun? Login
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

  backButton: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 25,
  },

  backText: {
    color: '#333333',
    fontSize: 14,
    marginLeft: 6,
  },

  logoContainer: {
    alignItems: 'center',
    marginBottom: 8,
  },

  logo: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#EE4D2D',
    marginTop: 5,
  },

  title: {
    textAlign: 'center',
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 15,
  },

  subtitle: {
    textAlign: 'center',
    color: '#777777',
    fontSize: 14,
    marginTop: 5,
    marginBottom: 25,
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

  loginButton: {
    minHeight: 44,
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 10,
  },

  loginText: {
    color: '#EE4D2D',
    fontSize: 14,
  },
});