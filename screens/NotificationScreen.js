import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function NotificationScreen() {
  const insets = useSafeAreaInsets();

  const [selectedCategory, setSelectedCategory] =
    useState('Pilihan Teratas');

  const orderNotifications = [
    {
      id: 1,
      icon: 'cube-outline',
      title: 'Pesanan sedang diproses',
      description:
        'Pesanan kamu sedang diproses oleh penjual.',
      time: '10 menit lalu',
    },
    {
      id: 2,
      icon: 'car-outline',
      title: 'Pesanan sedang dikirim',
      description:
        'Pesanan kamu sedang dalam perjalanan.',
      time: '1 jam lalu',
    },
    {
      id: 3,
      icon: 'checkmark-circle-outline',
      title: 'Pesanan telah diterima',
      description:
        'Pesanan kamu telah berhasil diterima.',
      time: 'Kemarin',
    },
  ];

  /*
   * KATEGORI UPDATE TERBARU
   */
  const categories = [
    {
      id: 1,
      title: 'Pilihan Teratas',
      icon: 'star-outline',
    },
    {
      id: 2,
      title: 'Promo Shopee',
      icon: 'pricetag-outline',
    },
    {
      id: 3,
      title: 'Keuangan',
      icon: 'wallet-outline',
    },
    {
      id: 4,
      title: 'Info Shopee',
      icon: 'information-circle-outline',
    },
  ];

  /*
   * LIST NOTIFIKASI
   */
  const updateNotifications = [
    {
      id: 1,
      category: 'Pilihan Teratas',
      icon: 'gift-outline',
      title: 'Voucher Spesial Untukmu',
      description:
        'Ada voucher menarik yang bisa kamu gunakan hari ini.',
      time: 'Baru saja',
    },
    {
      id: 2,
      category: 'Pilihan Teratas',
      icon: 'sparkles-outline',
      title: 'Rekomendasi Produk',
      description:
        'Temukan produk yang mungkin kamu sukai.',
      time: '15 menit lalu',
    },
    {
      id: 3,
      category: 'Promo Shopee',
      icon: 'flash-outline',
      title: 'Flash Sale Dimulai!',
      description:
        'Dapatkan berbagai produk dengan harga spesial.',
      time: '30 menit lalu',
    },
    {
      id: 4,
      category: 'Promo Shopee',
      icon: 'pricetag-outline',
      title: 'Diskon Besar Hari Ini',
      description:
        'Ada berbagai promo dan diskon menarik untukmu.',
      time: '1 jam lalu',
    },
    {
      id: 5,
      category: 'Keuangan',
      icon: 'wallet-outline',
      title: 'Promo ShopeePay',
      description:
        'Nikmati promo menarik menggunakan ShopeePay.',
      time: '2 jam lalu',
    },
    {
      id: 6,
      category: 'Keuangan',
      icon: 'ticket-outline',
      title: 'Promo Penjualan Tiket',
      description:
        'Dapatkan harga spesial untuk tiket pilihan.',
      time: 'Kemarin',
    },
    {
      id: 7,
      category: 'Info Shopee',
      icon: 'information-circle-outline',
      title: 'Informasi Terbaru Shopee',
      description:
        'Lihat informasi dan pembaruan terbaru dari Shopee.',
      time: 'Kemarin',
    },
    {
      id: 8,
      category: 'Info Shopee',
      icon: 'megaphone-outline',
      title: 'Info Layanan Shopee',
      description:
        'Ada informasi penting mengenai layanan Shopee.',
      time: '2 hari lalu',
    },
  ];

  const filteredUpdates = updateNotifications.filter(
    (item) => item.category === selectedCategory
  );

  return (
    <View style={styles.container}>

      {/* ========================= */}
      {/* HEADER */}
      {/* ========================= */}

      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 10,
          },
        ]}
      >
        <Text style={styles.headerTitle}>
          Notifikasi
        </Text>

        <View style={styles.headerIcons}>

          <Pressable
            style={styles.headerButton}
            onPress={() => {}}
          >
            <Ionicons
              name="cart-outline"
              size={24}
              color="#FFFFFF"
            />
          </Pressable>

          <Pressable
            style={styles.headerButton}
            onPress={() => {}}
          >
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={23}
              color="#FFFFFF"
            />
          </Pressable>

        </View>
      </View>


      <ScrollView
        style={styles.scrollView}
        showsVerticalScrollIndicator={false}
      >

        {/* ========================= */}
        {/* STATUS PESANAN */}
        {/* ========================= */}

        <View style={styles.section}>

          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              Status Pesanan
            </Text>

            <Pressable
              style={styles.seeAllButton}
              onPress={() => {}}
            >
              <Text style={styles.seeAllText}>
                Lihat Semua
              </Text>

              <Ionicons
                name="chevron-forward"
                size={15}
                color="#888888"
              />
            </Pressable>

          </View>


          {orderNotifications.map((item) => (
            <Pressable
              key={item.id}
              style={({ pressed }) => [
                styles.orderCard,
                pressed && styles.pressed,
              ]}
              onPress={() => {}}
            >

              <View style={styles.orderImage}>
                <Ionicons
                  name={item.icon}
                  size={32}
                  color="#EE4D2D"
                />
              </View>

              <View style={styles.orderContent}>

                <View style={styles.orderTitleRow}>

                  <Text
                    style={styles.orderTitle}
                    numberOfLines={1}
                  >
                    {item.title}
                  </Text>

                  <Text style={styles.orderTime}>
                    {item.time}
                  </Text>

                </View>

                <Text
                  style={styles.orderDescription}
                  numberOfLines={2}
                >
                  {item.description}
                </Text>

                <View style={styles.orderDetail}>
                  <Text style={styles.orderDetailText}>
                    Lihat detail
                  </Text>

                  <Ionicons
                    name="chevron-forward"
                    size={13}
                    color="#EE4D2D"
                  />
                </View>

              </View>

            </Pressable>
          ))}

        </View>


        {/* ========================= */}
        {/* UPDATE TERBARU */}
        {/* ========================= */}

        <View style={styles.updateSection}>

          <Text style={styles.sectionTitle}>
            Update Terbaru
          </Text>


          {/* KATEGORI MODEL DEALS + ICON */}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryScroll}
          >

            {categories.map((category) => {
              const active =
                selectedCategory === category.title;

              return (
                <Pressable
                  key={category.id}
                  onPress={() =>
                    setSelectedCategory(category.title)
                  }
                  style={({ pressed }) => [
                    styles.categoryItem,
                    active && styles.categoryActive,
                    pressed && styles.pressed,
                  ]}
                >

                  <Ionicons
                    name={category.icon}
                    size={19}
                    color={
                      active
                        ? '#EE4D2D'
                        : '#777777'
                    }
                  />

                  <Text
                    style={[
                      styles.categoryText,
                      active && styles.categoryTextActive,
                    ]}
                  >
                    {category.title}
                  </Text>

                </Pressable>
              );
            })}

          </ScrollView>


          {/* ========================= */}
          {/* LIST NOTIFIKASI */}
          {/* ========================= */}

          <View style={styles.notificationList}>

            {filteredUpdates.map((item) => (
              <Pressable
                key={item.id}
                style={({ pressed }) => [
                  styles.notificationItem,
                  pressed && styles.pressed,
                ]}
                onPress={() => {}}
              >

                {/* ICON KECIL DI KIRI */}

                <View style={styles.notificationIcon}>
                  <Ionicons
                    name={item.icon}
                    size={24}
                    color="#EE4D2D"
                  />
                </View>


                {/* ISI NOTIFIKASI */}

                <View style={styles.notificationContent}>

                  <View style={styles.notificationTitleRow}>

                    <Text
                      style={styles.notificationTitle}
                      numberOfLines={1}
                    >
                      {item.title}
                    </Text>

                    <Text style={styles.notificationTime}>
                      {item.time}
                    </Text>

                  </View>

                  <Text
                    style={styles.notificationDescription}
                    numberOfLines={2}
                  >
                    {item.description}
                  </Text>

                </View>

              </Pressable>
            ))}

          </View>

        </View>

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  /* ========================= */
  /* HEADER */
  /* ========================= */

  header: {
    height: 88,
    backgroundColor: '#EE4D2D',
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  headerIcons: {
    position: 'absolute',
    right: 10,
    top: 28,
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  /* ========================= */
  /* SCROLL */
  /* ========================= */

  scrollView: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },

  /* ========================= */
  /* STATUS PESANAN */
  /* ========================= */

  section: {
    paddingTop: 16,
    paddingHorizontal: 12,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 10,
  },

  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#222222',
  },

  seeAllButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  seeAllText: {
    fontSize: 12,
    color: '#888888',
  },

  orderCard: {
    width: '100%',
    minHeight: 84,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 7,
    marginBottom: 9,
    padding: 9,
    flexDirection: 'row',
  },

  orderImage: {
    width: 62,
    height: 62,
    backgroundColor: '#FFF4F1',
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  orderContent: {
    flex: 1,
    justifyContent: 'center',
  },

  orderTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  orderTitle: {
    flex: 1,
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333333',
    marginRight: 8,
  },

  orderTime: {
    fontSize: 9,
    color: '#999999',
  },

  orderDescription: {
    fontSize: 10,
    color: '#777777',
    lineHeight: 15,
    marginTop: 4,
  },

  orderDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  orderDetailText: {
    fontSize: 10,
    color: '#EE4D2D',
  },

  /* ========================= */
  /* UPDATE TERBARU */
  /* ========================= */

  updateSection: {
    marginTop: 8,
    paddingTop: 16,
    paddingBottom: 20,
  },

  categoryScroll: {
    paddingHorizontal: 12,
    paddingTop: 12,
    paddingBottom: 10,
  },

  /*
   * TAB-NYA SENGAJA DIBUAT SEPERTI
   * KATEGORI DI DEALS:
   * bukan card besar.
   */

  categoryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginRight: 8,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },

  categoryActive: {
    borderBottomColor: '#EE4D2D',
  },

  categoryText: {
    fontSize: 11,
    color: '#777777',
    marginLeft: 5,
  },

  categoryTextActive: {
    color: '#EE4D2D',
    fontWeight: 'bold',
  },

  /* ========================= */
  /* LIST NOTIFIKASI */
  /* ========================= */

  notificationList: {
    width: '100%',
  },

  /*
   * BUKAN CARD.
   * Bentuknya list notif biasa.
   */

  notificationItem: {
    width: '100%',
    minHeight: 72,
    paddingHorizontal: 12,
    paddingVertical: 10,
    flexDirection: 'row',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F2',
  },

  notificationIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF4F1',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 10,
  },

  notificationContent: {
    flex: 1,
    justifyContent: 'center',
  },

  notificationTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  notificationTitle: {
    flex: 1,
    fontSize: 12,
    fontWeight: '600',
    color: '#333333',
    marginRight: 8,
  },

  notificationTime: {
    fontSize: 9,
    color: '#999999',
  },

  notificationDescription: {
    fontSize: 10,
    color: '#777777',
    lineHeight: 15,
    marginTop: 4,
  },

  pressed: {
    opacity: 0.65,
  },

});