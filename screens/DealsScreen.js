import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

export default function DealsScreen({ navigation }) {
  const insets = useSafeAreaInsets();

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

  const flashSaleProducts = products.filter(
    (product) => product.flashSale
  );

  if (loadingProducts) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator
          size="large"
          color="#EE4D2D"
        />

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
            paddingTop: insets.top + 10,
          },
        ]}
      >
        <View>
          <Text style={styles.title}>
            Shopee Deals
          </Text>

          <Text style={styles.subtitle}>
            Diskon eksklusif | Promo terbaik
          </Text>
        </View>

        <View style={styles.headerActions}>

          <Pressable
            style={styles.headerIcon}
            onPress={() => {}}
          >
            <Ionicons
              name="cart-outline"
              size={25}
              color="#FFFFFF"
            />
          </Pressable>

          <Pressable
            style={styles.headerIcon}
            onPress={() => {}}
          >
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={24}
              color="#FFFFFF"
            />
          </Pressable>

        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: 30,
        }}
      >

        {/* FLASH SALE */}
        <View style={styles.flashSection}>

          <View style={styles.flashHeader}>

            <View>
              <Text style={styles.flashTitle}>
                FLASH SALE
              </Text>

              <Text style={styles.flashSubtitle}>
                Berakhir dalam
              </Text>
            </View>

            <View style={styles.timerContainer}>

              <Text style={styles.timer}>
                01
              </Text>

              <Text style={styles.timerSeparator}>
                :
              </Text>

              <Text style={styles.timer}>
                59
              </Text>

              <Text style={styles.timerSeparator}>
                :
              </Text>

              <Text style={styles.timer}>
                59
              </Text>

            </View>

          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={
              styles.flashList
            }
          >

            {flashSaleProducts.map((product) => (
              <Pressable
                key={product.id}
                style={({ pressed }) => [
                  styles.flashCard,
                  pressed &&
                    styles.flashCardPressed,
                ]}
                onPress={() =>
                  navigation.navigate(
                    'ProductDetail',
                    {
                      product,
                    }
                  )
                }
              >

                <View style={styles.flashImage}>

                  <Ionicons
                    name={product.icon}
                    size={58}
                    color="#EE4D2D"
                  />

                  {product.discount > 0 && (
                    <View
                      style={
                        styles.discountBadge
                      }
                    >
                      <Text
                        style={
                          styles.discountText
                        }
                      >
                        {product.discount}%
                      </Text>
                    </View>
                  )}

                </View>

                <Text
                  style={styles.flashProductName}
                  numberOfLines={2}
                >
                  {product.name}
                </Text>

                <Text style={styles.flashPrice}>
                  Rp
                  {product.price.toLocaleString(
                    'id-ID'
                  )}
                </Text>

                <Text style={styles.flashSold}>
                  {product.sold}+ terjual
                </Text>

              </Pressable>
            ))}

          </ScrollView>

        </View>

        {/* CATEGORY */}
        <View style={styles.categoryContainer}>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={
              styles.categoryScroll
            }
          >

            <Pressable
              style={[
                styles.categoryTab,
                styles.categoryTabActive,
              ]}
            >
              <Text
                style={
                  styles.categoryTextActive
                }
              >
                Semua
              </Text>
            </Pressable>

            <Pressable style={styles.categoryTab}>
              <Text style={styles.categoryText}>
                Elektronik
              </Text>
            </Pressable>

            <Pressable style={styles.categoryTab}>
              <Text style={styles.categoryText}>
                Fashion
              </Text>
            </Pressable>

            <Pressable style={styles.categoryTab}>
              <Text style={styles.categoryText}>
                Beauty
              </Text>
            </Pressable>

            <Pressable style={styles.categoryTab}>
              <Text style={styles.categoryText}>
                Rumah
              </Text>
            </Pressable>

            <Pressable style={styles.categoryTab}>
              <Text style={styles.categoryText}>
                Gaming
              </Text>
            </Pressable>

          </ScrollView>

        </View>

        {/* PRODUCT LIST */}
        <View style={styles.productSection}>

          <Text style={styles.sectionTitle}>
            Semua Deals
          </Text>

          <View style={styles.productGrid}>

            {products.map((product) => (

              <Pressable
                key={product.id}
                style={({ pressed }) => [
                  styles.productCard,
                  pressed &&
                    styles.productCardPressed,
                ]}
                onPress={() =>
                  navigation.navigate(
                    'ProductDetail',
                    {
                      product,
                    }
                  )
                }
              >

                <View style={styles.productImage}>

                  <Ionicons
                    name={product.icon}
                    size={62}
                    color="#EE4D2D"
                  />

                  {product.discount > 0 && (
                    <View
                      style={
                        styles.productDiscount
                      }
                    >
                      <Text
                        style={
                          styles.productDiscountText
                        }
                      >
                        {product.discount}%
                      </Text>
                    </View>
                  )}

                </View>

                <View
                  style={styles.productInfo}
                >

                  <Text
                    style={styles.productName}
                    numberOfLines={2}
                  >
                    {product.name}
                  </Text>

                  <Text style={styles.productPrice}>
                    Rp
                    {product.price.toLocaleString(
                      'id-ID'
                    )}
                  </Text>

                  <View
                    style={styles.infoRow}
                  >

                    <View
                      style={
                        styles.ratingContainer
                      }
                    >
                      <Ionicons
                        name="star"
                        size={12}
                        color="#FFB000"
                      />

                      <Text
                        style={styles.rating}
                      >
                        {product.rating}
                      </Text>
                    </View>

                    <Text
                      style={styles.sold}
                    >
                      {product.sold}+ terjual
                    </Text>

                  </View>

                  <Text
                    style={styles.location}
                  >
                    {product.location}
                  </Text>

                  <Pressable
                    style={styles.buyButton}
                    onPress={() =>
                      navigation.navigate(
                        'ProductDetail',
                        {
                          product,
                        }
                      )
                    }
                  >
                    <Text
                      style={styles.buyButtonText}
                    >
                      Beli
                    </Text>
                  </Pressable>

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
    backgroundColor: '#F5F5F5',
  },

  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
  },

  loadingText: {
    marginTop: 12,
    color: '#777777',
    fontSize: 14,
  },

  header: {
    backgroundColor: '#EE4D2D',
    paddingHorizontal: 16,
    paddingBottom: 14,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    color: '#FFFFFF',
    fontSize: 20,
    fontWeight: 'bold',
  },

  subtitle: {
    color: '#FFE5DF',
    fontSize: 12,
    marginTop: 3,
  },

  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  headerIcon: {
    width: 38,
    height: 38,
    justifyContent: 'center',
    alignItems: 'center',
  },

  flashSection: {
    backgroundColor: '#EE4D2D',
    paddingBottom: 16,
  },

  flashHeader: {
    paddingHorizontal: 16,
    paddingTop: 14,
    paddingBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  flashTitle: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },

  flashSubtitle: {
    color: '#FFE5DF',
    fontSize: 11,
    marginTop: 2,
  },

  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  timer: {
    backgroundColor: '#FFFFFF',
    color: '#EE4D2D',
    fontWeight: 'bold',
    fontSize: 13,
    paddingHorizontal: 5,
    paddingVertical: 4,
    borderRadius: 3,
  },

  timerSeparator: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginHorizontal: 3,
  },

  flashList: {
    paddingHorizontal: 12,
  },

  flashCard: {
    width: 145,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    marginHorizontal: 4,
    overflow: 'hidden',
  },

  flashCardPressed: {
    opacity: 0.75,
  },

  flashImage: {
    height: 120,
    backgroundColor: '#FFF5F2',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  discountBadge: {
    position: 'absolute',
    top: 6,
    right: 6,
    backgroundColor: '#FFB000',
    paddingHorizontal: 5,
    paddingVertical: 2,
    borderRadius: 3,
  },

  discountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },

  flashProductName: {
    fontSize: 12,
    color: '#333333',
    marginHorizontal: 9,
    marginTop: 8,
    height: 32,
  },

  flashPrice: {
    fontSize: 14,
    color: '#EE4D2D',
    fontWeight: 'bold',
    marginHorizontal: 9,
    marginTop: 5,
  },

  flashSold: {
    fontSize: 10,
    color: '#999999',
    marginHorizontal: 9,
    marginTop: 3,
    marginBottom: 10,
  },

  categoryContainer: {
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },

  categoryScroll: {
    paddingHorizontal: 12,
  },

  categoryTab: {
    paddingHorizontal: 16,
    paddingVertical: 13,
    marginHorizontal: 3,
  },

  categoryTabActive: {
    borderBottomWidth: 2,
    borderBottomColor: '#EE4D2D',
  },

  categoryText: {
    color: '#777777',
    fontSize: 13,
  },

  categoryTextActive: {
    color: '#EE4D2D',
    fontSize: 13,
    fontWeight: 'bold',
  },

  productSection: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingHorizontal: 10,
    paddingTop: 14,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12,
  },

  productGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  productCard: {
    width: '48.5%',
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 5,
    marginBottom: 10,
    overflow: 'hidden',
  },

  productCardPressed: {
    opacity: 0.75,
  },

  productImage: {
    height: 150,
    backgroundColor: '#FFF5F2',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },

  productDiscount: {
    position: 'absolute',
    top: 7,
    right: 7,
    backgroundColor: '#FFB000',
    paddingHorizontal: 6,
    paddingVertical: 3,
    borderRadius: 3,
  },

  productDiscountText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: 'bold',
  },

  productInfo: {
    padding: 9,
  },

  productName: {
    fontSize: 13,
    color: '#333333',
    lineHeight: 18,
    minHeight: 36,
  },

  productPrice: {
    color: '#EE4D2D',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 7,
  },

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },

  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rating: {
    fontSize: 10,
    color: '#555555',
    marginLeft: 2,
  },

  sold: {
    fontSize: 10,
    color: '#999999',
    marginLeft: 6,
  },

  location: {
    fontSize: 10,
    color: '#999999',
    marginTop: 4,
  },

  buyButton: {
    backgroundColor: '#EE4D2D',
    height: 34,
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: 4,
    marginTop: 9,
  },

  buyButtonText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

});