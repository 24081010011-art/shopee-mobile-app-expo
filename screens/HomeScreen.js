import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  ScrollView,
  FlatList,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import ProductCard from '../components/ProductCard';
import PromoCard from '../components/PromoCard';

const categories = [
  { id: 1, name: 'Fashion', icon: 'shirt-outline' },
  { id: 2, name: 'Elektronik', icon: 'phone-portrait-outline' },
  { id: 3, name: 'Beauty', icon: 'sparkles-outline' },
  { id: 4, name: 'Rumah', icon: 'home-outline' },
  { id: 5, name: 'Gaming', icon: 'game-controller-outline' },
  { id: 6, name: 'Makanan', icon: 'fast-food-outline' },
  { id: 7, name: 'Olahraga', icon: 'football-outline' },
  { id: 8, name: 'Aksesoris', icon: 'watch-outline' },
];

export default function HomeScreen({ navigation }) {
  const insets = useSafeAreaInsets();

  // =========================
  // DATA PRODUK DARI DATABASE
  // =========================

  const [products, setProducts] = useState([]);
  const [loadingProducts, setLoadingProducts] = useState(true);

  useEffect(() => {
    fetch('http://192.168.1.40/shopee-api/products.php')
      .then((response) => response.json())
      .then((data) => {
        if (data.success) {
          setProducts(data.data);
        } else {
          console.log(
            'Gagal mengambil produk:',
            data.message
          );
        }
      })
      .catch((error) => {
        console.log(
          'Error mengambil produk:',
          error
        );
      })
      .finally(() => {
        setLoadingProducts(false);
      });
  }, []);

  const [searchText, setSearchText] = useState('');

  // =========================
  // FILTER PRODUK
  // =========================

  const filteredProducts = products.filter((product) => {
    const keyword = searchText
      .toLowerCase()
      .trim();

    return (
      product.name
        .toLowerCase()
        .includes(keyword) ||
      product.category
        .toLowerCase()
        .includes(keyword)
    );
  });

  const flashSaleProducts =
    filteredProducts.filter(
      (product) => product.flashSale
    );

  // Produk untuk kolom kiri
  const leftProducts =
    filteredProducts.filter(
      (_, index) => index % 2 === 1
    );

  // Produk untuk kolom kanan
  const rightProducts =
    filteredProducts.filter(
      (_, index) => index % 2 === 0
    );

  // =========================
  // LOADING
  // =========================

  if (loadingProducts) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>
          Memuat produk...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>

      {/* HEADER */}
      <View
        style={[
          styles.header,
          {
            paddingTop: insets.top + 8,
          },
        ]}
      >

        <View style={styles.searchContainer}>

          <Ionicons
            name="search-outline"
            size={21}
            color="#777777"
          />

          <TextInput
            style={styles.searchInput}
            placeholder="Cari di Shopee..."
            placeholderTextColor="#999999"
            value={searchText}
            onChangeText={setSearchText}
            returnKeyType="search"
          />

          {searchText.length > 0 && (
            <Pressable
              onPress={() => setSearchText('')}
            >
              <Ionicons
                name="close-circle"
                size={19}
                color="#999999"
              />
            </Pressable>
          )}

        </View>

        <Pressable
          style={styles.headerIcon}
          onPress={() => {}}
        >
          <Ionicons
            name="cart-outline"
            size={27}
            color="#FFFFFF"
          />
        </Pressable>

        <Pressable
          style={styles.headerIcon}
          onPress={() => {}}
        >
          <Ionicons
            name="chatbubble-ellipses-outline"
            size={25}
            color="#FFFFFF"
          />
        </Pressable>

      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* SHORTCUT */}
        <View style={styles.shortcutContainer}>

          <Pressable
            style={styles.shortcutItem}
            onPress={() => {}}
          >
            <View style={styles.shortcutIcon}>
              <Ionicons
                name="wallet-outline"
                size={25}
                color="#EE4D2D"
              />
            </View>

            <Text style={styles.shortcutTitle}>
              SPay
            </Text>

            <Text style={styles.shortcutSubtitle}>
              Bayar
            </Text>
          </Pressable>

          <View style={styles.shortcutDivider} />

          <Pressable
            style={styles.shortcutItem}
            onPress={() => {}}
          >
            <View style={styles.shortcutIcon}>
              <Ionicons
                name="logo-bitcoin"
                size={25}
                color="#EE4D2D"
              />
            </View>

            <Text style={styles.shortcutTitle}>
              Koin
            </Text>

            <Text style={styles.shortcutSubtitle}>
              Klaim
            </Text>
          </Pressable>

          <View style={styles.shortcutDivider} />

          <Pressable
            style={styles.shortcutItem}
            onPress={() => {}}
          >
            <View style={styles.shortcutIcon}>
              <Ionicons
                name="card-outline"
                size={25}
                color="#EE4D2D"
              />
            </View>

            <Text style={styles.shortcutTitle}>
              SPayLater
            </Text>

            <Text style={styles.shortcutSubtitle}>
              Cicilan
            </Text>
          </Pressable>

        </View>

        {/* KATEGORI */}
        <View style={styles.section}>

          <View style={styles.sectionHeader}>

            <Text style={styles.sectionTitle}>
              Kategori
            </Text>

            <Pressable onPress={() => {}}>
              <Text style={styles.seeAll}>
                Lihat Semua
              </Text>
            </Pressable>

          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={
              styles.categoryList
            }
          >

            {categories.map((category) => (
              <Pressable
                key={category.id}
                style={({ pressed }) => [
                  styles.categoryItem,
                  pressed &&
                    styles.categoryPressed,
                ]}
                onPress={() =>
                  setSearchText(category.name)
                }
              >

                <View style={styles.categoryIcon}>

                  <Ionicons
                    name={category.icon}
                    size={27}
                    color="#EE4D2D"
                  />

                </View>

                <Text style={styles.categoryName}>
                  {category.name}
                </Text>

              </Pressable>
            ))}

          </ScrollView>

        </View>

        {/* FLASH SALE */}
        <View style={styles.section}>

          <View style={styles.sectionHeader}>

            <View style={styles.flashTitleContainer}>

              <Ionicons
                name="flash"
                size={21}
                color="#EE4D2D"
              />

              <Text style={styles.sectionTitle}>
                Flash Sale
              </Text>

            </View>

            <Pressable onPress={() => {}}>
              <Text style={styles.seeAll}>
                Lihat Semua
              </Text>
            </Pressable>

          </View>

          {flashSaleProducts.length > 0 ? (

            <FlatList
              data={flashSaleProducts}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) =>
                item.id.toString()
              }
              contentContainerStyle={
                styles.flashList
              }
              renderItem={({ item }) => (

                <View
                  style={styles.flashCardWrapper}
                >

                  <ProductCard
                    product={item}
                    onPress={() =>
                      navigation.navigate(
                        'ProductDetail',
                        {
                          product: item,
                        }
                      )
                    }
                  />

                </View>

              )}
            />

          ) : (

            <View style={styles.emptyContainer}>

              <Ionicons
                name="search-outline"
                size={35}
                color="#BBBBBB"
              />

              <Text style={styles.emptyText}>
                Produk Flash Sale tidak ditemukan
              </Text>

            </View>

          )}

        </View>

        {/* REKOMENDASI */}
        <View style={styles.section}>

          <View style={styles.recommendationHeader}>

            <Text style={styles.sectionTitle}>
              Rekomendasi Untuk Kamu
            </Text>

          </View>

          {filteredProducts.length > 0 ? (

            <View style={styles.masonryContainer}>

              {/* KOLOM KIRI */}
              <View style={styles.masonryColumn}>

                <PromoCard
                  onPress={() => {}}
                />

                {leftProducts.map((item) => (

                  <ProductCard
                    key={item.id}
                    product={item}
                    onPress={() =>
                      navigation.navigate(
                        'ProductDetail',
                        {
                          product: item,
                        }
                      )
                    }
                  />

                ))}

              </View>

              {/* KOLOM KANAN */}
              <View style={styles.masonryColumn}>

                {rightProducts.map((item) => (

                  <ProductCard
                    key={item.id}
                    product={item}
                    onPress={() =>
                      navigation.navigate(
                        'ProductDetail',
                        {
                          product: item,
                        }
                      )
                    }
                  />

                ))}

              </View>

            </View>

          ) : (

            <View style={styles.emptySearch}>

              <Ionicons
                name="search-outline"
                size={50}
                color="#CCCCCC"
              />

              <Text
                style={styles.emptySearchTitle}
              >
                Produk tidak ditemukan
              </Text>

              <Text
                style={styles.emptySearchText}
              >
                Coba gunakan kata kunci lain
              </Text>

            </View>

          )}

        </View>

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

  // =========================
  // LOADING
  // =========================

  loadingContainer: {
    flex: 1,
    backgroundColor: '#F5F5F5',
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: '#777777',
    fontSize: 14,
  },

  /* HEADER */

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EE4D2D',
    paddingHorizontal: 10,
    paddingBottom: 10,
  },

  searchContainer: {
    flex: 1,
    height: 42,
    backgroundColor: '#FFFFFF',
    borderRadius: 5,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
  },

  searchInput: {
    flex: 1,
    fontSize: 14,
    color: '#333333',
    marginLeft: 8,
    paddingVertical: 0,
  },

  headerIcon: {
    width: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 3,
  },

  /* SHORTCUT */

  shortcutContainer: {
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 13,
    marginBottom: 8,
  },

  shortcutItem: {
    flex: 1,
    alignItems: 'center',
  },

  shortcutIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF3EF',
    alignItems: 'center',
    justifyContent: 'center',
  },

  shortcutTitle: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#333333',
    marginTop: 5,
  },

  shortcutSubtitle: {
    fontSize: 10,
    color: '#888888',
    marginTop: 2,
  },

  shortcutDivider: {
    width: 1,
    height: 45,
    backgroundColor: '#EEEEEE',
  },

  /* SECTION */

  section: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingTop: 14,
    paddingBottom: 8,
  },

  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 12,
  },

  recommendationHeader: {
    paddingHorizontal: 12,
  },

  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },

  seeAll: {
    fontSize: 12,
    color: '#EE4D2D',
  },

  /* KATEGORI */

  categoryList: {
    paddingHorizontal: 10,
    paddingTop: 13,
  },

  categoryItem: {
    width: 76,
    alignItems: 'center',
    marginHorizontal: 3,
  },

  categoryPressed: {
    opacity: 0.6,
  },

  categoryIcon: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#FFF4F1',
    justifyContent: 'center',
    alignItems: 'center',
  },

  categoryName: {
    fontSize: 11,
    color: '#444444',
    textAlign: 'center',
    marginTop: 6,
  },

  /* FLASH SALE */

  flashTitleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  flashList: {
    paddingHorizontal: 12,
    paddingTop: 12,
  },

  flashCardWrapper: {
    width: 175,
    marginRight: 10,
  },

  /* MASONRY */

  masonryContainer: {
    flexDirection: 'row',
    width: '100%',
    paddingHorizontal: 4,
    paddingTop: 12,
    alignItems: 'flex-start',
  },

  masonryColumn: {
    width: '50%',
    paddingHorizontal: 4,
  },

  /* EMPTY */

  emptyContainer: {
    height: 170,
    alignItems: 'center',
    justifyContent: 'center',
  },

  emptyText: {
    color: '#999999',
    fontSize: 13,
    marginTop: 8,
  },

  emptySearch: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 50,
  },

  emptySearchTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#666666',
    marginTop: 10,
  },

  emptySearchText: {
    fontSize: 12,
    color: '#999999',
    marginTop: 5,
  },

  bottomSpace: {
    height: 20,
  },

});