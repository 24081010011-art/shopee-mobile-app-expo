import React from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

export default function ProductCard({ product, onPress }) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >

      {/* GAMBAR PRODUK */}
      <View style={styles.imageContainer}>

        <Ionicons
          name={product.icon}
          size={70}
          color="#EE4D2D"
        />

        {product.discount > 0 && (
          <View style={styles.discountBadge}>
            <Text style={styles.discountText}>
              {product.discount}%
            </Text>
          </View>
        )}

      </View>


      {/* NAMA PRODUK */}
      <View style={styles.nameContainer}>
        <Text
          style={styles.name}
          numberOfLines={2}
        >
          {product.name}
        </Text>
      </View>


      {/* HARGA */}
      <Text style={styles.price}>
        Rp{product.price.toLocaleString('id-ID')}
      </Text>


      {/* RATING + TERJUAL */}
      <View style={styles.infoRow}>

        <View style={styles.ratingContainer}>

          <Ionicons
            name="star"
            size={12}
            color="#FFB000"
          />

          <Text style={styles.rating}>
            {product.rating}
          </Text>

        </View>

        <Text style={styles.sold}>
          {product.sold}+ terjual
        </Text>

      </View>


      {/* LOKASI */}
      <Text style={styles.location}>
        {product.location}
      </Text>

    </Pressable>
  );
}


const styles = StyleSheet.create({

  card: {
    width: '100%',
    height: 250,
    backgroundColor: '#FFFFFF',
    borderRadius: 6,
    overflow: 'hidden',
    marginBottom: 8,
    elevation: 2,
  },

  cardPressed: {
    opacity: 0.75,
  },


  /* GAMBAR PRODUK */

  imageContainer: {
    width: '100%',
    height: 175,
    backgroundColor: '#FFF4F1',
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },


  /* DISKON */

  discountBadge: {
    position: 'absolute',
    top: 0,
    right: 0,
    backgroundColor: '#EE4D2D',
    paddingHorizontal: 7,
    paddingVertical: 4,
    borderBottomLeftRadius: 5,
  },

  discountText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: 'bold',
  },


  /* NAMA PRODUK */

  nameContainer: {
    height: 35,
    marginTop: 8,
    marginHorizontal: 9,
    justifyContent: 'flex-start',
  },

  name: {
    fontSize: 13,
    color: '#333333',
    lineHeight: 18,
  },


  /* HARGA */

  price: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#EE4D2D',
    marginTop: 7,
    marginHorizontal: 9,
  },


  /* RATING + TERJUAL */

  infoRow: {
    height: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 5,
    marginHorizontal: 9,
  },

  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rating: {
    fontSize: 11,
    color: '#555555',
    marginLeft: 3,
  },

  sold: {
    fontSize: 10,
    color: '#888888',
    marginLeft: 7,
  },


  /* LOKASI */

  location: {
    fontSize: 10,
    color: '#888888',
    marginTop: 5,
    marginBottom: 10,
    marginHorizontal: 9,
  },

});