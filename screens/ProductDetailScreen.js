import React, { useState } from 'react';

import {
  View,
  Text,
  ScrollView,
  Pressable,
  StyleSheet,
  Alert,
  Image,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function ProductDetailScreen({ route, navigation }) {
  const insets = useSafeAreaInsets();

  const { product } = route.params;

  const [selectedVariant, setSelectedVariant] = useState('Hitam');
  const [selectedSize, setSelectedSize] = useState('M');
  const [currentImage, setCurrentImage] = useState(0);
  const [showMenu, setShowMenu] = useState(false);

  const variants = ['Hitam', 'Putih', 'Biru'];
  const sizes = ['S', 'M', 'L', 'XL'];

  const images = [
    product.icon,
    product.icon,
    product.icon,
  ];

  const handleShare = () => {
    Alert.alert(
      'Bagikan Produk',
      'Link produk berhasil disiapkan untuk dibagikan.'
    );
  };

  const handleMenu = () => {
    setShowMenu(!showMenu);
  };

  const handleAddToCart = () => {
    Alert.alert(
      'Keranjang',
      `${product.name} berhasil ditambahkan ke keranjang.`
    );
  };

  const handleBuy = () => {
    Alert.alert(
      'Beli Sekarang',
      `Kamu memilih ${product.name}.`
    );
  };

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 5,
          },
        ]}
      >
        <Pressable
          style={styles.headerButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons
            name="arrow-back"
            size={24}
            color="#FFFFFF"
          />
        </Pressable>

        <View style={styles.headerSpacer} />

        <Pressable
          style={styles.headerButton}
          onPress={handleShare}
        >
          <Ionicons
            name="share-social-outline"
            size={23}
            color="#FFFFFF"
          />
        </Pressable>

        <Pressable
          style={styles.headerButton}
          onPress={() => {
            navigation.navigate('MainTabs', {
              screen: 'Saya',
            });
          }}
        >
          <Ionicons
            name="cart-outline"
            size={25}
            color="#FFFFFF"
          />
        </Pressable>

        <Pressable
          style={styles.headerButton}
          onPress={handleMenu}
        >
          <Ionicons
            name="ellipsis-vertical"
            size={23}
            color="#FFFFFF"
          />
        </Pressable>
      </View>

      {/* MENU TITIK TIGA */}
      {showMenu && (
        <View style={styles.menuPopup}>

          <Pressable
            style={styles.menuItem}
            onPress={() => {
              setShowMenu(false);
              Alert.alert(
                'Laporkan Produk',
                'Fitur laporan produk.'
              );
            }}
          >
            <Ionicons
              name="flag-outline"
              size={18}
              color="#444444"
            />

            <Text style={styles.menuText}>
              Laporkan Produk
            </Text>
          </Pressable>

          <Pressable
            style={styles.menuItem}
            onPress={() => {
              setShowMenu(false);
              Alert.alert(
                'Bantuan',
                'Pusat bantuan produk.'
              );
            }}
          >
            <Ionicons
              name="help-circle-outline"
              size={18}
              color="#444444"
            />

            <Text style={styles.menuText}>
              Bantuan
            </Text>
          </Pressable>

        </View>
      )}

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >

        {/* FOTO PRODUK */}
        <View style={styles.imageSection}>

          <ScrollView
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={(event) => {
              const width =
                event.nativeEvent.layoutMeasurement.width;

              const offset =
                event.nativeEvent.contentOffset.x;

              setCurrentImage(
                Math.round(offset / width)
              );
            }}
          >
            {images.map((icon, index) => (
              <View
                key={index}
                style={styles.productImage}
              >
                <Ionicons
                  name={icon}
                  size={125}
                  color="#EE4D2D"
                />
              </View>
            ))}
          </ScrollView>

          {/* NOMOR FOTO */}
          <View style={styles.imageCount}>
            <Text style={styles.imageCountText}>
              {currentImage + 1}/3
            </Text>
          </View>

          {/* DOT INDICATOR */}
          <View style={styles.dotContainer}>
            {images.map((_, index) => (
              <View
                key={index}
                style={[
                  styles.dot,
                  index === currentImage &&
                    styles.activeDot,
                ]}
              />
            ))}
          </View>

        </View>

        {/* HARGA + NAMA */}
        <View style={styles.productInfo}>

          <View style={styles.priceRow}>
            <Text style={styles.price}>
              Rp{product.price.toLocaleString('id-ID')}
            </Text>

            {product.discount > 0 && (
              <View style={styles.discountBadge}>
                <Text style={styles.discountText}>
                  {product.discount}% OFF
                </Text>
              </View>
            )}
          </View>

          <Text style={styles.productName}>
            {product.name}
          </Text>

          <View style={styles.ratingRow}>

            <Ionicons
              name="star"
              size={15}
              color="#FFB000"
            />

            <Text style={styles.rating}>
              {product.rating}
            </Text>

            <View style={styles.verticalLine} />

            <Text style={styles.sold}>
              {product.sold}+ terjual
            </Text>

          </View>

        </View>

        {/* PILIHAN VARIAN */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Pilih Warna / Jenis
          </Text>

          <View style={styles.optionContainer}>
            {variants.map((variant) => (
              <Pressable
                key={variant}
                style={[
                  styles.optionButton,
                  selectedVariant === variant &&
                    styles.selectedOption,
                ]}
                onPress={() =>
                  setSelectedVariant(variant)
                }
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedVariant === variant &&
                      styles.selectedOptionText,
                  ]}
                >
                  {variant}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.selectedText}>
            Dipilih: {selectedVariant}
          </Text>

        </View>

        {/* UKURAN */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Ukuran
          </Text>

          <View style={styles.optionContainer}>
            {sizes.map((size) => (
              <Pressable
                key={size}
                style={[
                  styles.sizeButton,
                  selectedSize === size &&
                    styles.selectedOption,
                ]}
                onPress={() =>
                  setSelectedSize(size)
                }
              >
                <Text
                  style={[
                    styles.optionText,
                    selectedSize === size &&
                      styles.selectedOptionText,
                  ]}
                >
                  {size}
                </Text>
              </Pressable>
            ))}
          </View>

          <Text style={styles.selectedText}>
            Ukuran: {selectedSize}
          </Text>

        </View>

        {/* PENGIRIMAN */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Pengiriman
          </Text>

          <View style={styles.shippingRow}>

            <Ionicons
              name="location-outline"
              size={20}
              color="#EE4D2D"
            />

            <View style={styles.shippingInfo}>
              <Text style={styles.shippingTitle}>
                Dikirim dari
              </Text>

              <Text style={styles.shippingText}>
                {product.location}
              </Text>
            </View>

          </View>

          <View style={styles.shippingRow}>

            <Ionicons
              name="car-outline"
              size={20}
              color="#EE4D2D"
            />

            <View style={styles.shippingInfo}>
              <Text style={styles.shippingTitle}>
                Ongkir
              </Text>

              <Text style={styles.shippingText}>
                Mulai dari Rp10.000
              </Text>
            </View>

          </View>

          <View style={styles.shippingRow}>

            <Ionicons
              name="time-outline"
              size={20}
              color="#EE4D2D"
            />

            <View style={styles.shippingInfo}>
              <Text style={styles.shippingTitle}>
                Estimasi tiba
              </Text>

              <Text style={styles.shippingText}>
                2 - 4 hari
              </Text>
            </View>

          </View>

        </View>

        {/* DESKRIPSI */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Deskripsi Produk
          </Text>

          <Text style={styles.description}>
            {product.name} merupakan produk pilihan
            dengan kualitas terbaik dan harga yang
            terjangkau.
          </Text>

          <Text style={styles.description}>
            Produk ini cocok digunakan untuk kebutuhan
            sehari-hari. Pesanan akan dikemas dengan
            aman sebelum dikirim kepada pembeli.
          </Text>

        </View>

        {/* JAMINAN SHOPEE */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Jaminan Shopee
          </Text>

          <View style={styles.guaranteeRow}>

            <View style={styles.guaranteeIcon}>
              <Ionicons
                name="shield-checkmark-outline"
                size={22}
                color="#EE4D2D"
              />
            </View>

            <View style={styles.guaranteeInfo}>
              <Text style={styles.guaranteeTitle}>
                Shopee Guarantee
              </Text>

              <Text style={styles.guaranteeText}>
                Perlindungan pembeli selama transaksi.
              </Text>
            </View>

          </View>

        </View>

        {/* ULASAN */}
        <View style={styles.section}>

          <View style={styles.reviewHeader}>

            <Text style={styles.sectionTitle}>
              Ulasan Produk
            </Text>

            <Pressable>
              <Text style={styles.seeAll}>
                Lihat Semua
              </Text>
            </Pressable>

          </View>

          <View style={styles.reviewSummary}>

            <Text style={styles.reviewScore}>
              {product.rating}
            </Text>

            <View>

              <View style={styles.starRow}>
                <Ionicons
                  name="star"
                  size={16}
                  color="#FFB000"
                />
                <Ionicons
                  name="star"
                  size={16}
                  color="#FFB000"
                />
                <Ionicons
                  name="star"
                  size={16}
                  color="#FFB000"
                />
                <Ionicons
                  name="star"
                  size={16}
                  color="#FFB000"
                />
                <Ionicons
                  name="star"
                  size={16}
                  color="#FFB000"
                />
              </View>

              <Text style={styles.reviewCount}>
                Berdasarkan ulasan pembeli
              </Text>

            </View>

          </View>

          <View style={styles.reviewBox}>

            <View style={styles.reviewerRow}>

              <View style={styles.reviewerAvatar}>
                <Ionicons
                  name="person"
                  size={18}
                  color="#999999"
                />
              </View>

              <Text style={styles.reviewerName}>
                Pembeli Shopee
              </Text>

            </View>

            <Text style={styles.reviewText}>
              Produknya bagus, sesuai dengan deskripsi.
              Pengiriman juga cepat dan barang sampai
              dengan aman.
            </Text>

          </View>

        </View>

        {/* TOKO */}
        <View style={styles.section}>

          <Text style={styles.sectionTitle}>
            Profil Toko
          </Text>

          <View style={styles.shopRow}>

            <View style={styles.shopAvatar}>
              <Ionicons
                name="storefront"
                size={28}
                color="#EE4D2D"
              />
            </View>

            <View style={styles.shopInfo}>

              <Text style={styles.shopName}>
                Shopee Official Store
              </Text>

              <Text style={styles.shopStatus}>
                Online • Aktif
              </Text>

              <View style={styles.shopRatingRow}>

                <Ionicons
                  name="star"
                  size={13}
                  color="#FFB000"
                />

                <Text style={styles.shopRating}>
                  4.9
                </Text>

                <Text style={styles.shopSeparator}>
                  •
                </Text>

                <Text style={styles.shopFollowers}>
                  98% kepuasan
                </Text>

              </View>

            </View>

            <Pressable style={styles.visitButton}>
              <Text style={styles.visitText}>
                Kunjungi
              </Text>
            </Pressable>

          </View>

        </View>

        <View style={styles.bottomSpace} />

      </ScrollView>

      {/* BOTTOM ACTION */}
      <View
        style={[
          styles.bottomBar,
          {
            paddingBottom: Math.max(insets.bottom, 8),
          },
        ]}
      >

        <Pressable
          style={styles.bottomChat}
          onPress={() => {}}
        >
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={22}
            color="#EE4D2D"
          />

          <Text style={styles.bottomLabel}>
            Chat
          </Text>
        </Pressable>

        <Pressable
          style={styles.bottomCart}
          onPress={handleAddToCart}
        >
          <Ionicons
            name="cart-outline"
            size={22}
            color="#EE4D2D"
          />

          <Text style={styles.bottomLabel}>
            Keranjang
          </Text>
        </Pressable>

        <Pressable
          style={({ pressed }) => [
            styles.buyButton,
            pressed && styles.buyButtonPressed,
          ]}
          onPress={handleBuy}
        >
          <Text style={styles.buyText}>
            Beli
          </Text>

          <Text style={styles.buyPrice}>
            Rp{product.price.toLocaleString('id-ID')}
          </Text>
        </Pressable>

      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  /* HEADER */

  header: {
    backgroundColor: '#EE4D2D',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
    paddingBottom: 7,
  },

  headerButton: {
    width: 43,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerSpacer: {
    flex: 1,
  },

  /* MENU */

  menuPopup: {
    position: 'absolute',
    top: 70,
    right: 8,
    width: 175,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    elevation: 8,
    zIndex: 20,
    paddingVertical: 5,
  },

  menuItem: {
    height: 45,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 13,
  },

  menuText: {
    fontSize: 13,
    color: '#444444',
    marginLeft: 10,
  },

  /* SCROLL */

  scrollContent: {
    paddingBottom: 95,
  },

  /* IMAGE */

  imageSection: {
    height: 360,
    backgroundColor: '#FFFFFF',
    position: 'relative',
  },

  productImage: {
    width: 390,
    height: 330,
    backgroundColor: '#FFF4F1',
    alignItems: 'center',
    justifyContent: 'center',
  },

  imageCount: {
    position: 'absolute',
    right: 12,
    bottom: 38,
    backgroundColor: 'rgba(0,0,0,0.55)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 12,
  },

  imageCountText: {
    color: '#FFFFFF',
    fontSize: 11,
  },

  dotContainer: {
    position: 'absolute',
    bottom: 12,
    left: 0,
    right: 0,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 5,
  },

  dot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    backgroundColor: '#CCCCCC',
  },

  activeDot: {
    width: 16,
    backgroundColor: '#EE4D2D',
  },

  /* PRODUCT INFO */

  productInfo: {
    backgroundColor: '#FFFFFF',
    padding: 14,
  },

  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  price: {
    color: '#EE4D2D',
    fontSize: 24,
    fontWeight: 'bold',
  },

  discountBadge: {
    marginLeft: 8,
    backgroundColor: '#FFF0EC',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderRadius: 4,
  },

  discountText: {
    color: '#EE4D2D',
    fontSize: 10,
    fontWeight: 'bold',
  },

  productName: {
    fontSize: 16,
    lineHeight: 23,
    color: '#333333',
    marginTop: 7,
  },

  ratingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 11,
  },

  rating: {
    color: '#333333',
    fontSize: 13,
    marginLeft: 4,
  },

  verticalLine: {
    width: 1,
    height: 14,
    backgroundColor: '#DDDDDD',
    marginHorizontal: 9,
  },

  sold: {
    color: '#777777',
    fontSize: 12,
  },

  /* SECTION */

  section: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    padding: 14,
  },

  sectionTitle: {
    color: '#333333',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  /* OPTIONS */

  optionContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  optionButton: {
    minWidth: 65,
    height: 34,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },

  sizeButton: {
    width: 45,
    height: 34,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedOption: {
    borderColor: '#EE4D2D',
    backgroundColor: '#FFF4F1',
  },

  optionText: {
    color: '#555555',
    fontSize: 12,
  },

  selectedOptionText: {
    color: '#EE4D2D',
    fontWeight: 'bold',
  },

  selectedText: {
    color: '#999999',
    fontSize: 11,
    marginTop: 10,
  },

  /* SHIPPING */

  shippingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 13,
  },

  shippingInfo: {
    marginLeft: 10,
  },

  shippingTitle: {
    fontSize: 12,
    color: '#888888',
  },

  shippingText: {
    fontSize: 13,
    color: '#444444',
    marginTop: 2,
  },

  /* DESCRIPTION */

  description: {
    fontSize: 13,
    color: '#666666',
    lineHeight: 21,
    marginBottom: 8,
  },

  /* GUARANTEE */

  guaranteeRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  guaranteeIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF3EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  guaranteeInfo: {
    marginLeft: 10,
    flex: 1,
  },

  guaranteeTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#444444',
  },

  guaranteeText: {
    fontSize: 11,
    color: '#888888',
    marginTop: 3,
  },

  /* REVIEW */

  reviewHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  seeAll: {
    fontSize: 12,
    color: '#EE4D2D',
  },

  reviewSummary: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  reviewScore: {
    color: '#EE4D2D',
    fontSize: 27,
    fontWeight: 'bold',
    marginRight: 12,
  },

  starRow: {
    flexDirection: 'row',
  },

  reviewCount: {
    color: '#999999',
    fontSize: 10,
    marginTop: 4,
  },

  reviewBox: {
    paddingTop: 12,
  },

  reviewerRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  reviewerAvatar: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#EEEEEE',
    alignItems: 'center',
    justifyContent: 'center',
  },

  reviewerName: {
    fontSize: 12,
    color: '#444444',
    marginLeft: 8,
  },

  reviewText: {
    color: '#666666',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 9,
  },

  /* SHOP */

  shopRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  shopAvatar: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFF3EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  shopInfo: {
    flex: 1,
    marginLeft: 10,
  },

  shopName: {
    fontSize: 13,
    fontWeight: 'bold',
    color: '#333333',
  },

  shopStatus: {
    fontSize: 10,
    color: '#777777',
    marginTop: 3,
  },

  shopRatingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 4,
  },

  shopRating: {
    fontSize: 10,
    color: '#555555',
    marginLeft: 3,
  },

  shopSeparator: {
    fontSize: 10,
    color: '#AAAAAA',
    marginHorizontal: 5,
  },

  shopFollowers: {
    fontSize: 10,
    color: '#777777',
  },

  visitButton: {
    borderWidth: 1,
    borderColor: '#EE4D2D',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 4,
  },

  visitText: {
    color: '#EE4D2D',
    fontSize: 11,
  },

  /* BOTTOM */

  bottomSpace: {
    height: 15,
  },

  bottomBar: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#FFFFFF',
    borderTopWidth: 1,
    borderTopColor: '#DDDDDD',
    minHeight: 66,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 7,
    gap: 5,
  },

  bottomChat: {
    width: 62,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bottomCart: {
    width: 72,
    alignItems: 'center',
    justifyContent: 'center',
  },

  bottomLabel: {
    color: '#EE4D2D',
    fontSize: 9,
    marginTop: 3,
  },

  buyButton: {
    flex: 1,
    height: 46,
    backgroundColor: '#EE4D2D',
    borderRadius: 5,
    alignItems: 'center',
    justifyContent: 'center',
  },

  buyButtonPressed: {
    backgroundColor: '#D84326',
  },

  buyText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  buyPrice: {
    color: '#FFFFFF',
    fontSize: 10,
    marginTop: 2,
  },
});