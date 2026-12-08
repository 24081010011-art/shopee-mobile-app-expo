import React, {
  useEffect,
  useState,
} from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import AsyncStorage from '@react-native-async-storage/async-storage';

export default function ProfileScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  const [user, setUser] = useState(null);

  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser =
          await AsyncStorage.getItem('user');

        if (storedUser) {
          setUser(JSON.parse(storedUser));
        }
      } catch (error) {
        console.log(
          'Gagal mengambil data user:',
          error
        );
      }
    };

    loadUser();
  }, []);

  const showFeature = (title, message) => {
    Alert.alert(
      title,
      message || 'Fitur ini akan segera tersedia.'
    );
  };

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Apakah kamu yakin ingin logout?',
      [
        {
          text: 'Batal',
          style: 'cancel',
        },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: async () => {
            try {
              await AsyncStorage.removeItem('user');

              navigation.replace('Login');
            } catch (error) {
              console.log(
                'Gagal logout:',
                error
              );

              Alert.alert(
                'Error',
                'Gagal melakukan logout.'
              );
            }
          },
        },
      ]
    );
  };

  const orderMenus = [
    {
      id: 1,
      title: 'Belum Bayar',
      icon: 'wallet-outline',
      message:
        'Menampilkan pesanan yang belum dibayar.',
    },
    {
      id: 2,
      title: 'Dikemas',
      icon: 'cube-outline',
      message:
        'Menampilkan pesanan yang sedang dikemas.',
    },
    {
      id: 3,
      title: 'Dikirim',
      icon: 'car-outline',
      message:
        'Menampilkan pesanan yang sedang dikirim.',
    },
    {
      id: 4,
      title: 'Beri Penilaian',
      icon: 'star-outline',
      badge: '+300',
      message:
        'Menampilkan produk yang bisa diberi penilaian.',
    },
  ];

  const walletMenus = [
    {
      id: 1,
      title: 'ShopeePay',
      subtitle: 'Rp8.380',
      icon: 'wallet-outline',
      message:
        'Saldo ShopeePay kamu: Rp8.380',
    },
    {
      id: 2,
      title: 'Koin Shopee',
      subtitle: 'Klaim Bonus',
      icon: 'logo-bitcoin',
      dot: true,
      message:
        'Klaim bonus Koin Shopee.',
    },
    {
      id: 3,
      title: 'Voucher Saya',
      subtitle: '50+ Voucher',
      icon: 'ticket-outline',
      dot: true,
      message:
        'Kamu memiliki lebih dari 50 voucher.',
    },
    {
      id: 4,
      title: 'Instal ShopeePay',
      subtitle: 'Bonus 100.000',
      icon: 'wallet-outline',
      message:
        'Instal ShopeePay untuk mendapatkan bonus.',
    },
  ];

  const financeMenus = [
    {
      id: 1,
      title: 'SPayLater',
      description:
        'Cicilan Pasti 0% +\nDiskon 50RB',
      icon: 'wallet-outline',
      message:
        'SPayLater - fitur pembayaran cicilan.',
    },
    {
      id: 2,
      title: 'SPinjam',
      description:
        'Gratis Biaya Admin\ndan 25RB Koin',
      icon: 'cash-outline',
      badge: 'Baru',
      message:
        'SPinjam - fitur pinjaman.',
    },
    {
      id: 3,
      title: 'SeaBank',
      description:
        'Gratis Transfer\nAntar Bank',
      icon: 'card-outline',
      message:
        'SeaBank - fitur layanan perbankan.',
    },
    {
      id: 4,
      title: 'Asuransi',
      description:
        'Dapatkan\npertanggungan Rp...',
      icon: 'shield-checkmark-outline',
      message:
        'Asuransi - fitur perlindungan.',
    },
  ];

  const activityMenus = [
    {
      id: 1,
      title: 'Mulai Jual',
      icon: 'storefront-outline',
      message:
        'Kamu bisa mulai menjual produk di sini.',
    },
    {
      id: 2,
      title: 'Shopee\nAffiliate Prog...',
      icon: 'bag-handle-outline',
      message:
        'Program Shopee Affiliate.',
    },
    {
      id: 3,
      title: 'Favorit Saya',
      icon: 'heart-outline',
      message:
        'Menampilkan produk favorit kamu.',
    },
    {
      id: 4,
      title: 'ShopeeVIP\nReferral',
      icon: 'ribbon-outline',
      message:
        'Program referral ShopeeVIP.',
    },
    {
      id: 5,
      title: 'Bagi-Bagi\nVoucher',
      icon: 'gift-outline',
      message:
        'Bagikan voucher kepada teman.',
    },
    {
      id: 6,
      title: 'Terakhir\nDilihat',
      icon: 'time-outline',
      message:
        'Menampilkan produk yang terakhir dilihat.',
    },
  ];

  return (
    <View style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        style={styles.scrollView}
        contentContainerStyle={{
          paddingBottom: 25,
        }}
      >

        {/* ========================= */}
        {/* PROFILE HEADER */}
        {/* ========================= */}

        <View
          style={[
            styles.profileHeader,
            {
              paddingTop: insets.top + 10,
            },
          ]}
        >

          <View style={styles.profileRow}>

            {/* AVATAR */}

            <Pressable
              style={styles.avatar}
              onPress={() =>
                navigation.navigate(
                  'PersonalData'
                )
              }
            >
              <Ionicons
                name="person"
                size={35}
                color="#EE4D2D"
              />
            </Pressable>

            {/* USER INFO */}

            <View style={styles.userInfo}>

              <View style={styles.usernameRow}>

                <Text
                  style={styles.username}
                  numberOfLines={1}
                >
                  {user?.username ||
                    'Pengguna'}
                </Text>

                <View
                  style={styles.silverBadge}
                >
                  <Text
                    style={styles.silverText}
                  >
                    Silver
                  </Text>

                  <Ionicons
                    name="chevron-forward"
                    size={11}
                    color="#555555"
                  />
                </View>

              </View>

              <View style={styles.followRow}>

                <Text style={styles.followText}>
                  81 Mengikuti
                </Text>

                <Text style={styles.followText}>
                  0 Pengikut
                </Text>

              </View>

              {user?.email && (
                <Text
                  style={styles.emailText}
                  numberOfLines={1}
                >
                  {user.email}
                </Text>
              )}

            </View>

            {/* HEADER ACTION */}

            <View style={styles.headerActions}>

              <Pressable
                style={styles.headerAction}
                onPress={() =>
                  navigation.navigate(
                    'PersonalData'
                  )
                }
              >
                <Ionicons
                  name="settings-outline"
                  size={25}
                  color="#FFFFFF"
                />
              </Pressable>

              <Pressable
                style={styles.headerAction}
                onPress={() =>
                  showFeature(
                    'Keranjang',
                    'Fitur keranjang akan kita hubungkan ke database selanjutnya.'
                  )
                }
              >
                <Ionicons
                  name="cart-outline"
                  size={27}
                  color="#FFFFFF"
                />

                <View
                  style={styles.cartBadge}
                >
                  <Text
                    style={
                      styles.cartBadgeText
                    }
                  >
                    0
                  </Text>
                </View>
              </Pressable>

              <Pressable
                style={styles.headerAction}
                onPress={() =>
                  showFeature(
                    'Pesan',
                    'Fitur chat akan kita buat selanjutnya.'
                  )
                }
              >
                <Ionicons
                  name="chatbubble-ellipses-outline"
                  size={25}
                  color="#FFFFFF"
                />
              </Pressable>

            </View>

          </View>

          {/* VIP BANNER */}

          <Pressable
            style={styles.vipBanner}
            onPress={() =>
              showFeature(
                'ShopeeVIP',
                'Fitur ShopeeVIP belum tersedia pada versi tugas ini.'
              )
            }
          >

            <View style={styles.vipIcon}>
              <Text style={styles.vipText}>
                VIP
              </Text>
            </View>

            <Text
              style={styles.vipDescription}
            >
              Dengan VIP kamu sudah hemat{' '}
              <Text style={styles.vipPrice}>
                Rp201.380
              </Text>
            </Text>

            <Ionicons
              name="chevron-forward"
              size={18}
              color="#EE4D2D"
            />

          </Pressable>

        </View>

        {/* ========================= */}
        {/* PESANAN SAYA */}
        {/* ========================= */}

        <View style={styles.section}>

          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              Pesanan Saya
            </Text>

            <Pressable
              style={styles.seeAll}
              onPress={() =>
                showFeature(
                  'Riwayat Pesanan',
                  'Riwayat pesanan akan terhubung ke database setelah fitur order dibuat.'
                )
              }
            >
              <Text style={styles.seeAllText}>
                Lihat Riwayat Pesanan
              </Text>

              <Ionicons
                name="chevron-forward"
                size={16}
                color="#888888"
              />
            </Pressable>

          </View>

          {/* ORDER ICONS */}

          <View style={styles.orderRow}>

            {orderMenus.map((item) => (
              <Pressable
                key={item.id}
                style={styles.orderItem}
                onPress={() =>
                  showFeature(
                    item.title,
                    item.message
                  )
                }
              >

                <View
                  style={
                    styles.orderIconWrapper
                  }
                >

                  <Ionicons
                    name={item.icon}
                    size={31}
                    color="#333333"
                  />

                  {item.badge && (
                    <View
                      style={styles.orderBadge}
                    >
                      <Text
                        style={
                          styles.orderBadgeText
                        }
                      >
                        {item.badge}
                      </Text>
                    </View>
                  )}

                </View>

                <Text style={styles.orderText}>
                  {item.title}
                </Text>

              </Pressable>
            ))}

          </View>

          {/* EXTRA ORDER MENU */}

          <Pressable
            style={styles.extraMenu}
            onPress={() =>
              showFeature(
                'Pulsa, Tagihan & Tiket',
                'Fitur pulsa, tagihan dan tiket belum tersedia.'
              )
            }
          >

            <Ionicons
              name="phone-portrait-outline"
              size={27}
              color="#20BFA3"
            />

            <Text style={styles.extraTitle}>
              Pulsa, Tagihan & Tiket
            </Text>

            <Text
              style={styles.extraPromo}
              numberOfLines={1}
            >
              Diskon Pengguna Baru
            </Text>

            <Ionicons
              name="chevron-forward"
              size={17}
              color="#AAAAAA"
            />

          </Pressable>

          <Pressable
            style={styles.extraMenu}
            onPress={() =>
              showFeature(
                'ShopeeFood',
                'Fitur ShopeeFood belum tersedia.'
              )
            }
          >

            <Ionicons
              name="restaurant-outline"
              size={27}
              color="#EE4D2D"
            />

            <Text style={styles.extraTitle}>
              ShopeeFood
            </Text>

            <Text style={styles.extraPromo}>
              Gratis Ongkir
            </Text>

            <Ionicons
              name="chevron-forward"
              size={17}
              color="#AAAAAA"
            />

          </Pressable>

        </View>

        {/* ========================= */}
        {/* DOMPET SAYA */}
        {/* ========================= */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Dompet Saya
          </Text>

          <View style={styles.walletRow}>

            {walletMenus.map((item) => (
              <Pressable
                key={item.id}
                style={styles.walletItem}
                onPress={() =>
                  showFeature(
                    item.title,
                    item.message
                  )
                }
              >

                <View
                  style={
                    styles.walletIconWrapper
                  }
                >

                  <Ionicons
                    name={item.icon}
                    size={29}
                    color="#222222"
                  />

                  {item.dot && (
                    <View
                      style={styles.redDot}
                    />
                  )}

                </View>

                <Text
                  style={styles.walletTitle}
                  numberOfLines={1}
                >
                  {item.title}
                </Text>

                <Text
                  style={styles.walletSubtitle}
                  numberOfLines={1}
                >
                  {item.subtitle}
                </Text>

              </Pressable>
            ))}

          </View>

          {/* SHOPEEPAY PROMO */}

          <Pressable
            style={styles.walletPromo}
            onPress={() =>
              showFeature(
                'Aplikasi ShopeePay',
                'Promo ShopeePay akan tersedia pada pengembangan berikutnya.'
              )
            }
          >

            <View
              style={styles.walletPromoIcon}
            >
              <Text
                style={styles.shopeePayS}
              >
                S
              </Text>
            </View>

            <View
              style={styles.walletPromoText}
            >

              <Text
                style={styles.walletPromoTitle}
              >
                Aplikasi ShopeePay
              </Text>

              <Text
                style={
                  styles.walletPromoDescription
                }
              >
                Bonus Voucher Rp100.000
                untukmu
              </Text>

            </View>

            <View
              style={styles.downloadButton}
            >
              <Text style={styles.downloadText}>
                Download
              </Text>
            </View>

          </Pressable>

        </View>

        {/* ========================= */}
        {/* KEUANGAN */}
        {/* ========================= */}

        <View style={styles.section}>

          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              Keuangan
            </Text>

            <Pressable
              style={styles.seeAll}
              onPress={() =>
                showFeature(
                  'Keuangan',
                  'Menampilkan semua layanan keuangan.'
                )
              }
            >
              <Text style={styles.seeAllText}>
                Lihat Semua
              </Text>

              <Ionicons
                name="chevron-forward"
                size={16}
                color="#888888"
              />
            </Pressable>

          </View>

          <View style={styles.financeGrid}>

            {financeMenus.map((item) => (
              <Pressable
                key={item.id}
                style={styles.financeCard}
                onPress={() =>
                  showFeature(
                    item.title,
                    item.message
                  )
                }
              >

                <View style={styles.financeIcon}>
                  <Ionicons
                    name={item.icon}
                    size={28}
                    color="#EE4D2D"
                  />
                </View>

                <View
                  style={styles.financeContent}
                >

                  <Text
                    style={styles.financeTitle}
                  >
                    {item.title}
                  </Text>

                  <Text
                    style={
                      styles.financeDescription
                    }
                  >
                    {item.description}
                  </Text>

                </View>

                {item.badge && (
                  <View
                    style={styles.financeBadge}
                  >
                    <Text
                      style={
                        styles.financeBadgeText
                      }
                    >
                      {item.badge}
                    </Text>
                  </View>
                )}

                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color="#AAAAAA"
                />

              </Pressable>
            ))}

          </View>

        </View>

        {/* ========================= */}
        {/* AKTIVITAS SAYA */}
        {/* ========================= */}

        <View style={styles.section}>

          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              Aktivitas Saya
            </Text>

            <Pressable
              style={styles.seeAll}
              onPress={() =>
                showFeature(
                  'Aktivitas Saya',
                  'Menampilkan seluruh aktivitas akun.'
                )
              }
            >
              <Text style={styles.seeAllText}>
                Lihat Semua
              </Text>

              <Ionicons
                name="chevron-forward"
                size={16}
                color="#888888"
              />
            </Pressable>

          </View>

          <View style={styles.activityGrid}>

            {activityMenus.map((item) => (
              <Pressable
                key={item.id}
                style={styles.activityCard}
                onPress={() =>
                  showFeature(
                    item.title.replace(
                      '\n',
                      ' '
                    ),
                    item.message
                  )
                }
              >

                <Ionicons
                  name={item.icon}
                  size={28}
                  color="#EE4D2D"
                />

                <Text
                  style={styles.activityText}
                >
                  {item.title}
                </Text>

                <Ionicons
                  name="chevron-forward"
                  size={18}
                  color="#AAAAAA"
                />

              </Pressable>
            ))}

          </View>

        </View>

        {/* ========================= */}
        {/* BANTUAN */}
        {/* ========================= */}

        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Bantuan
          </Text>

          <Pressable
            style={styles.helpItem}
            onPress={() =>
              showFeature(
                'Pusat Bantuan',
                'Pusat Bantuan akan tersedia pada pengembangan berikutnya.'
              )
            }
          >

            <View style={styles.helpIcon}>
              <Ionicons
                name="help-circle-outline"
                size={27}
                color="#333333"
              />
            </View>

            <Text style={styles.helpText}>
              Pusat Bantuan
            </Text>

            <Ionicons
              name="chevron-forward"
              size={17}
              color="#AAAAAA"
            />

          </Pressable>

        </View>

        {/* ========================= */}
        {/* LOGOUT */}
        {/* ========================= */}

        <Pressable
          style={styles.logoutButton}
          onPress={handleLogout}
        >
          <Text style={styles.logoutText}>
            Logout
          </Text>
        </Pressable>

        <View style={styles.bottomSpace} />

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  scrollView: {
    flex: 1,
  },

  /* ========================= */
  /* PROFILE HEADER */
  /* ========================= */

  profileHeader: {
    backgroundColor: '#EE4D2D',
    paddingHorizontal: 14,
    paddingBottom: 12,
  },

  profileRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  avatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  userInfo: {
    flex: 1,
    marginLeft: 10,
  },

  usernameRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  username: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    maxWidth: 125,
  },

  emailText: {
    color: '#FFE5DF',
    fontSize: 10,
    marginTop: 3,
    maxWidth: 170,
  },

  silverBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F1F1F1',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 10,
    marginLeft: 7,
  },

  silverText: {
    color: '#555555',
    fontSize: 9,
    marginRight: 2,
  },

  followRow: {
    flexDirection: 'row',
    marginTop: 4,
  },

  followText: {
    color: '#FFFFFF',
    fontSize: 11,
    marginRight: 12,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  headerAction: {
    width: 35,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  cartBadge: {
    position: 'absolute',
    top: 1,
    right: -1,
    backgroundColor: '#FFFFFF',
    borderRadius: 9,
    paddingHorizontal: 3,
    minWidth: 19,
    height: 17,
    alignItems: 'center',
    justifyContent: 'center',
  },

  cartBadgeText: {
    color: '#EE4D2D',
    fontSize: 8,
    fontWeight: 'bold',
  },

  /* ========================= */
  /* VIP */
  /* ========================= */

  vipBanner: {
    height: 40,
    backgroundColor: '#FFF8E8',
    borderRadius: 6,
    marginTop: 11,
    paddingHorizontal: 8,
    flexDirection: 'row',
    alignItems: 'center',
  },

  vipIcon: {
    width: 40,
    height: 27,
    backgroundColor: '#F5D47A',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 3,
    marginRight: 8,
  },

  vipText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
  },

  vipDescription: {
    flex: 1,
    color: '#555555',
    fontSize: 11,
  },

  vipPrice: {
    color: '#EE4D2D',
    fontWeight: 'bold',
  },

  /* ========================= */
  /* SECTION */
  /* ========================= */

  section: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingHorizontal: 12,
    paddingVertical: 14,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 13,
  },

  sectionTitle: {
    color: '#222222',
    fontSize: 17,
    fontWeight: '500',
  },

  seeAll: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  seeAllText: {
    color: '#555555',
    fontSize: 11,
  },

  /* ========================= */
  /* PESANAN */
  /* ========================= */

  orderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 5,
  },

  orderItem: {
    width: '25%',
    alignItems: 'center',
  },

  orderIconWrapper: {
    width: 43,
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  orderBadge: {
    position: 'absolute',
    right: -8,
    top: -2,
    backgroundColor: '#EE4D2D',
    borderRadius: 9,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },

  orderBadgeText: {
    color: '#FFFFFF',
    fontSize: 8,
    fontWeight: 'bold',
  },

  orderText: {
    color: '#444444',
    fontSize: 10,
    textAlign: 'center',
    marginTop: 5,
  },

  extraMenu: {
    minHeight: 56,
    borderTopWidth: 1,
    borderTopColor: '#F0F0F0',
    flexDirection: 'row',
    alignItems: 'center',
  },

  extraTitle: {
    color: '#444444',
    fontSize: 12,
    marginLeft: 9,
    flex: 1,
  },

  extraPromo: {
    color: '#D96A59',
    fontSize: 10,
    maxWidth: 125,
    marginRight: 5,
  },

  /* ========================= */
  /* DOMPET */
  /* ========================= */

  walletRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 13,
  },

  walletItem: {
    width: '25%',
    alignItems: 'center',
  },

  walletIconWrapper: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
  },

  redDot: {
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: '#EE4D2D',
    position: 'absolute',
    right: 0,
    top: 0,
  },

  walletTitle: {
    color: '#444444',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 5,
  },

  walletSubtitle: {
    color: '#D96A59',
    fontSize: 9,
    textAlign: 'center',
    marginTop: 4,
  },

  walletPromo: {
    height: 70,
    backgroundColor: '#FFF7F7',
    borderRadius: 5,
    marginTop: 14,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  walletPromoIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: '#EE4D2D',
    alignItems: 'center',
    justifyContent: 'center',
  },

  shopeePayS: {
    color: '#FFFFFF',
    fontSize: 23,
    fontWeight: 'bold',
  },

  walletPromoText: {
    flex: 1,
    marginLeft: 9,
  },

  walletPromoTitle: {
    color: '#D75C4A',
    fontSize: 13,
    fontWeight: 'bold',
  },

  walletPromoDescription: {
    color: '#555555',
    fontSize: 10,
    marginTop: 4,
    fontWeight: '600',
  },

  downloadButton: {
    backgroundColor: '#EE4D2D',
    borderRadius: 5,
    paddingHorizontal: 11,
    paddingVertical: 8,
  },

  downloadText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },

  /* ========================= */
  /* KEUANGAN */
  /* ========================= */

  financeGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  financeCard: {
    width: '49%',
    minHeight: 94,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 7,
    marginBottom: 8,
    paddingHorizontal: 9,
    paddingVertical: 9,
    flexDirection: 'row',
    alignItems: 'center',
    position: 'relative',
  },

  financeIcon: {
    width: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },

  financeContent: {
    flex: 1,
    marginLeft: 5,
  },

  financeTitle: {
    color: '#444444',
    fontSize: 13,
  },

  financeDescription: {
    color: '#D96A59',
    fontSize: 9,
    lineHeight: 13,
    marginTop: 3,
  },

  financeBadge: {
    position: 'absolute',
    right: -1,
    top: -1,
    backgroundColor: '#EE4D2D',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderTopRightRadius: 7,
    borderBottomLeftRadius: 5,
  },

  financeBadgeText: {
    color: '#FFFFFF',
    fontSize: 8,
  },

  /* ========================= */
  /* AKTIVITAS */
  /* ========================= */

  activityGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  activityCard: {
    width: '49%',
    minHeight: 82,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 7,
    marginBottom: 8,
    paddingHorizontal: 9,
    flexDirection: 'row',
    alignItems: 'center',
  },

  activityText: {
    flex: 1,
    color: '#444444',
    fontSize: 12,
    lineHeight: 16,
    marginLeft: 9,
  },

  /* ========================= */
  /* BANTUAN */
  /* ========================= */

  helpItem: {
    minHeight: 58,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 7,
  },

  helpIcon: {
    width: 38,
    alignItems: 'center',
  },

  helpText: {
    flex: 1,
    color: '#444444',
    fontSize: 13,
    marginLeft: 4,
  },

  /* ========================= */
  /* LOGOUT */
  /* ========================= */

  logoutButton: {
    height: 45,
    marginHorizontal: 12,
    marginTop: 8,
    borderWidth: 1,
    borderColor: '#EE4D2D',
    borderRadius: 5,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  logoutText: {
    color: '#EE4D2D',
    fontSize: 14,
    fontWeight: 'bold',
  },

  bottomSpace: {
    height: 20,
  },

});