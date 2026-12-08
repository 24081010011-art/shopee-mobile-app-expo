import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  ScrollView,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import products from '../data/products';

export default function SearchScreen({ navigation }) {
  const [keyword, setKeyword] = useState('');

  const filteredProducts = products.filter((product) => {
    const searchText = keyword.toLowerCase();

    return (
      product.name.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText)
    );
  });

  return (
    <View style={styles.container}>

      {/* HEADER SEARCH */}
      <View style={styles.header}>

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

        <View style={styles.searchBox}>

          <Ionicons
            name="search-outline"
            size={19}
            color="#888888"
          />

          <TextInput
            value={keyword}
            onChangeText={setKeyword}
            placeholder="Cari di Shopee"
            placeholderTextColor="#999999"
            style={styles.searchInput}
            autoFocus
          />

          {keyword.length > 0 && (
            <Pressable
              onPress={() => setKeyword('')}
            >
              <Ionicons
                name="close-circle"
                size={18}
                color="#999999"
              />
            </Pressable>
          )}

        </View>

      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >

        {/* SAAT BELUM MENCARI */}
        {keyword.length === 0 && (
          <View style={styles.section}>

            <Text style={styles.sectionTitle}>
              Pencarian Populer
            </Text>

            <View style={styles.popularContainer}>

              {[
                'Skincare',
                'Sepatu',
                'Headphone',
                'Tas',
                'Fashion',
                'Keyboard',
              ].map((item) => (

                <Pressable
                  key={item}
                  style={styles.popularItem}
                  onPress={() => setKeyword(item)}
                >

                  <Ionicons
                    name="search-outline"
                    size={14}
                    color="#888888"
                  />

                  <Text style={styles.popularText}>
                    {item}
                  </Text>

                </Pressable>

              ))}

            </View>

          </View>
        )}

        {/* HASIL PENCARIAN */}
        {keyword.length > 0 && (
          <View style={styles.section}>

            <Text style={styles.resultTitle}>
              Hasil pencarian
            </Text>

            {filteredProducts.length === 0 ? (

              <View style={styles.emptyContainer}>

                <Ionicons
                  name="search-outline"
                  size={55}
                  color="#CCCCCC"
                />

                <Text style={styles.emptyTitle}>
                  Produk tidak ditemukan
                </Text>

                <Text style={styles.emptyText}>
                  Coba gunakan kata kunci lain.
                </Text>

              </View>

            ) : (

              filteredProducts.map((product) => (

                <Pressable
                  key={product.id}
                  style={({ pressed }) => [
                    styles.productItem,
                    pressed && styles.productPressed,
                  ]}
                  onPress={() => {}}
                >

                  <View style={styles.productImage}>

                    <Ionicons
                      name={product.icon}
                      size={42}
                      color="#EE4D2D"
                    />

                  </View>

                  <View style={styles.productInfo}>

                    <Text
                      style={styles.productName}
                      numberOfLines={2}
                    >
                      {product.name}
                    </Text>

                    <Text style={styles.productPrice}>
                      Rp{product.price.toLocaleString('id-ID')}
                    </Text>

                    <View style={styles.productMeta}>

                      <Ionicons
                        name="star"
                        size={11}
                        color="#FFB000"
                      />

                      <Text style={styles.rating}>
                        {product.rating}
                      </Text>

                      <Text style={styles.sold}>
                        {product.sold}+ terjual
                      </Text>

                    </View>

                    <Text style={styles.location}>
                      {product.location}
                    </Text>

                  </View>

                </Pressable>

              ))

            )}

          </View>
        )}

      </ScrollView>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },

  header: {
    backgroundColor: '#EE4D2D',
    paddingTop: 42,
    paddingBottom: 10,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
  },

  backButton: {
    width: 40,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 4,
  },

  searchBox: {
    flex: 1,
    height: 40,
    backgroundColor: '#FFFFFF',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
  },

  searchInput: {
    flex: 1,
    fontSize: 13,
    color: '#333333',
    marginLeft: 7,
    paddingVertical: 0,
  },

  section: {
    backgroundColor: '#FFFFFF',
    marginTop: 8,
    paddingHorizontal: 14,
    paddingVertical: 15,
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333333',
    marginBottom: 12,
  },

  popularContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },

  popularItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F7F7F7',
    borderWidth: 1,
    borderColor: '#EEEEEE',
    borderRadius: 3,
    paddingHorizontal: 9,
    paddingVertical: 7,
  },

  popularText: {
    fontSize: 11,
    color: '#555555',
    marginLeft: 5,
  },

  resultTitle: {
    fontSize: 13,
    color: '#333333',
    marginBottom: 10,
  },

  productItem: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    paddingVertical: 10,
  },

  productPressed: {
    opacity: 0.7,
  },

  productImage: {
    width: 95,
    height: 95,
    backgroundColor: '#FFF4F1',
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
  },

  productInfo: {
    flex: 1,
    marginLeft: 10,
    justifyContent: 'center',
  },

  productName: {
    fontSize: 13,
    color: '#333333',
    lineHeight: 18,
  },

  productPrice: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#EE4D2D',
    marginTop: 7,
  },

  productMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
  },

  rating: {
    fontSize: 10,
    color: '#555555',
    marginLeft: 3,
  },

  sold: {
    fontSize: 10,
    color: '#888888',
    marginLeft: 7,
  },

  location: {
    fontSize: 10,
    color: '#888888',
    marginTop: 4,
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 70,
  },

  emptyTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#555555',
    marginTop: 12,
  },

  emptyText: {
    fontSize: 11,
    color: '#999999',
    marginTop: 5,
  },

});