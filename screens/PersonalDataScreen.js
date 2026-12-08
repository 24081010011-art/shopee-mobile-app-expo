import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Image,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import * as ImagePicker from 'expo-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function PersonalDataScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const [name, setName] = useState('sasa_22');
  const [phone, setPhone] = useState('081234567890');
  const [email, setEmail] = useState('sasa22@gmail.com');
  const [address, setAddress] = useState(
    'Sidoarjo, Jawa Timur'
  );
  const [profileImage, setProfileImage] = useState(null);

  const pickFromGallery = async () => {
    const permission =
      await ImagePicker.requestMediaLibraryPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Izin Dibutuhkan',
        'Izinkan aplikasi mengakses galeri untuk memilih foto.'
      );
      return;
    }

    const result =
      await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const takePhoto = async () => {
    const permission =
      await ImagePicker.requestCameraPermissionsAsync();

    if (!permission.granted) {
      Alert.alert(
        'Izin Dibutuhkan',
        'Izinkan aplikasi menggunakan kamera untuk mengambil foto.'
      );
      return;
    }

    const result =
      await ImagePicker.launchCameraAsync({
        mediaTypes: ['images'],
        allowsEditing: true,
        aspect: [1, 1],
        quality: 0.8,
      });

    if (!result.canceled) {
      setProfileImage(result.assets[0].uri);
    }
  };

  const handleChangePhoto = () => {
    Alert.alert(
      'Ubah Foto Profil',
      'Pilih sumber foto',
      [
        {
          text: 'Ambil Foto',
          onPress: takePhoto,
        },
        {
          text: 'Pilih dari Galeri',
          onPress: pickFromGallery,
        },
        {
          text: 'Batal',
          style: 'cancel',
        },
      ]
    );
  };

  const handleSave = () => {
    Alert.alert(
      'Berhasil',
      'Data tersimpan.',
      [
        {
          text: 'OK',
          onPress: () => {
            navigation.navigate('MainTabs', {
              screen: 'Saya',
              params: {
                profileImage: profileImage,
                profileName: name,
              },
            });
          },
        },
      ]
    );
  };

  return (
    <View style={styles.container}>

      {/* ========================= */}
      {/* HEADER */}
      {/* ========================= */}

      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 8,
          },
        ]}
      >

        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#FFFFFF"
          />
        </Pressable>

        <Text style={styles.headerTitle}>
          Data Pribadi
        </Text>

      </View>


      {/* ========================= */}
      {/* KEYBOARD AREA */}
      {/* ========================= */}

      <KeyboardAvoidingView
        style={styles.keyboardArea}
        behavior={
          Platform.OS === 'ios'
            ? 'padding'
            : 'height'
        }
      >

        {/* ========================= */}
        {/* CONTENT */}
        {/* ========================= */}

        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >

          {/* ========================= */}
          {/* PROFILE */}
          {/* ========================= */}

          <View style={styles.profileSection}>

          <Pressable
            style={styles.profileTouchable}
            onPress={handleChangePhoto}
          >
            <View style={styles.avatar}>
              {profileImage ? (
                <Image
                  source={{ uri: profileImage }}
                  style={styles.profileImage}
                />
              ) : (
                <Ionicons
                  name="person"
                  size={38}
                  color="#EE4D2D"
                />
              )}
            </View>

            <View style={styles.changePhoto}>
              <Ionicons
                name="camera-outline"
                size={16}
                color="#EE4D2D"
              />

              <Text style={styles.changePhotoText}>
                Ubah Foto Profil
              </Text>
            </View>
          </Pressable>

        </View>


          {/* ========================= */}
          {/* INFORMASI PRIBADI */}
          {/* ========================= */}

          <View style={styles.formSection}>

            <Text style={styles.sectionTitle}>
              Informasi Pribadi
            </Text>


            {/* NAMA */}

            <View style={styles.formItem}>

              <Text style={styles.label}>
                Nama
              </Text>

              <TextInput
                value={name}
                onChangeText={setName}
                placeholder="Masukkan nama"
                placeholderTextColor="#AAAAAA"
                style={styles.input}
              />

            </View>


            {/* NOMOR TELEPON */}

            <View style={styles.formItem}>

              <Text style={styles.label}>
                Nomor Telepon
              </Text>

              <TextInput
                value={phone}
                onChangeText={setPhone}
                placeholder="Masukkan nomor telepon"
                placeholderTextColor="#AAAAAA"
                keyboardType="phone-pad"
                style={styles.input}
              />

            </View>


            {/* EMAIL */}

            <View style={styles.formItem}>

              <Text style={styles.label}>
                Email
              </Text>

              <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="Masukkan email"
                placeholderTextColor="#AAAAAA"
                keyboardType="email-address"
                autoCapitalize="none"
                style={styles.input}
              />

            </View>


            {/* ALAMAT */}

            <View style={styles.formItem}>

              <Text style={styles.label}>
                Alamat
              </Text>

              <TextInput
                value={address}
                onChangeText={setAddress}
                placeholder="Masukkan alamat"
                placeholderTextColor="#AAAAAA"
                multiline
                numberOfLines={3}
                textAlignVertical="top"
                style={[
                  styles.input,
                  styles.addressInput,
                ]}
              />

            </View>

          </View>


          {/* ========================= */}
          {/* INFORMASI AKUN */}
          {/* ========================= */}

          <View style={styles.accountSection}>

            <Text style={styles.sectionTitle}>
              Informasi Akun
            </Text>

            <Pressable
              style={styles.accountItem}
              onPress={() => {}}
            >

              <View style={styles.accountIcon}>
                <Ionicons
                  name="lock-closed-outline"
                  size={21}
                  color="#EE4D2D"
                />
              </View>

              <View style={styles.accountContent}>

                <Text style={styles.accountTitle}>
                  Ubah Kata Sandi
                </Text>

                <Text style={styles.accountDescription}>
                  Kelola keamanan akun kamu
                </Text>

              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color="#AAAAAA"
              />

            </Pressable>


            <Pressable
              style={styles.accountItem}
              onPress={() => {}}
            >

              <View style={styles.accountIcon}>
                <Ionicons
                  name="shield-checkmark-outline"
                  size={21}
                  color="#EE4D2D"
                />
              </View>

              <View style={styles.accountContent}>

                <Text style={styles.accountTitle}>
                  Keamanan Akun
                </Text>

                <Text style={styles.accountDescription}>
                  Atur keamanan dan verifikasi akun
                </Text>

              </View>

              <Ionicons
                name="chevron-forward"
                size={18}
                color="#AAAAAA"
              />

            </Pressable>

          </View>


          {/* EXTRA SPACE AGAR CONTENT */}
          {/* TIDAK TERTUTUP TOMBOL */}

          <View style={styles.bottomContentSpace} />

        </ScrollView>


        {/* ========================= */}
        {/* SIMPAN */}
        {/* ========================= */}

        <View
          style={[
            styles.saveContainer,
            {
              paddingBottom:
                Math.max(insets.bottom, 10),
            },
          ]}
        >

          <Pressable
            style={({ pressed }) => [
              styles.saveButton,
              pressed && styles.saveButtonPressed,
            ]}
            onPress={handleSave}
          >
            <Text style={styles.saveButtonText}>
              Simpan
            </Text>
          </Pressable>

        </View>

      </KeyboardAvoidingView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  /* ========================= */
  /* HEADER */
  /* ========================= */

  header: {
    height: 88,
    backgroundColor: '#EE4D2D',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
  },

  backButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
    marginLeft: 5,
  },

  /* ========================= */
  /* KEYBOARD AREA */
  /* ========================= */

  keyboardArea: {
    flex: 1,
  },

  /* ========================= */
  /* SCROLL */
  /* ========================= */

  scrollView: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 10,
  },

  /* ========================= */
  /* PROFILE */
  /* ========================= */

  profileSection: {
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    paddingVertical: 20,
  },

  profileTouchable: {
    alignItems: 'center',
    paddingHorizontal: 30,
    paddingVertical: 5,
  },

  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: '#FFF4F1',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#FFE0D9',
  },

  changePhoto: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 9,
  },

  changePhotoText: {
    color: '#EE4D2D',
    fontSize: 11,
    marginLeft: 4,
  },

  /* ========================= */
  /* FORM */
  /* ========================= */

  formSection: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingHorizontal: 14,
    paddingTop: 16,
    paddingBottom: 6,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#222222',
    marginBottom: 5,
  },

  formItem: {
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    paddingVertical: 10,
  },

  label: {
    fontSize: 11,
    color: '#777777',
    marginBottom: 3,
  },

  input: {
    minHeight: 38,
    paddingVertical: 5,
    paddingHorizontal: 0,
    fontSize: 13,
    color: '#333333',
  },

  addressInput: {
    minHeight: 70,
    paddingTop: 7,
  },

  /* ========================= */
  /* ACCOUNT */
  /* ========================= */

  accountSection: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingHorizontal: 14,
    paddingTop: 16,
  },

  accountItem: {
    minHeight: 64,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  accountIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFF4F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  accountContent: {
    flex: 1,
  },

  accountTitle: {
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
  },

  accountDescription: {
    fontSize: 10,
    color: '#999999',
    marginTop: 3,
  },

  /* ========================= */
  /* SAVE BUTTON */
  /* ========================= */

  saveContainer: {
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 14,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },

  saveButton: {
    height: 46,
    backgroundColor: '#EE4D2D',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  saveButtonPressed: {
    backgroundColor: '#D84326',
  },

  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  bottomContentSpace: {
    height: 15,
  },

  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: 38,
  },

});
