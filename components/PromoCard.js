import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  Pressable,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';


const promos = [
  {
    id: 1,
    title: 'FLASH SALE',
    subtitle: 'Diskon hingga 50%',
    icon: 'flash',
  },

  {
    id: 2,
    title: 'GRATIS ONGKIR',
    subtitle: 'Belanja lebih hemat',
    icon: 'car',
  },

  {
    id: 3,
    title: 'SERBA 10 RIBU',
    subtitle: 'Harga spesial hari ini',
    icon: 'pricetag',
  },

  {
    id: 4,
    title: 'PROMO ELEKTRONIK',
    subtitle: 'Diskon produk pilihan',
    icon: 'phone-portrait',
  },

  {
    id: 5,
    title: 'FASHION SALE',
    subtitle: 'Gaya baru harga hemat',
    icon: 'shirt',
  },

  {
    id: 6,
    title: 'PROMO SPESIAL',
    subtitle: 'Jangan sampai kelewatan',
    icon: 'gift',
  },
];


export default function PromoCard({ onPress }) {

  const [currentPromo, setCurrentPromo] = useState(0);


  /* GANTI POSTER SETIAP 3 DETIK */

  useEffect(() => {

    const timer = setInterval(() => {

      setCurrentPromo((previous) => {

        if (previous === promos.length - 1) {
          return 0;
        }

        return previous + 1;

      });

    }, 3000);


    return () => clearInterval(timer);

  }, []);


  const promo = promos[currentPromo];


  return (

    <Pressable
      onPress={onPress}

      style={({ pressed }) => [
        styles.card,
        pressed && styles.cardPressed,
      ]}
    >

      {/* POSTER */}

      <View style={styles.poster}>


        {/* ICON */}

        <View style={styles.iconCircle}>

          <Ionicons
            name={promo.icon}
            size={40}
            color="#FFFFFF"
          />

        </View>


        {/* JUDUL */}

        <Text style={styles.title}>
          {promo.title}
        </Text>


        {/* SUBTITLE */}

        <Text style={styles.subtitle}>
          {promo.subtitle}
        </Text>


        {/* BUTTON */}

        <View style={styles.button}>

          <Text style={styles.buttonText}>
            Lihat Sekarang
          </Text>

        </View>

      </View>


      {/* INDIKATOR */}

      <View style={styles.indicatorContainer}>

        {promos.map((item, index) => (

          <View
            key={item.id}

            style={[
              styles.indicator,

              index === currentPromo &&
                styles.activeIndicator,
            ]}
          />

        ))}

      </View>

    </Pressable>

  );

}


const styles = StyleSheet.create({

  card: {
    width: '100%',
    height: 280,

    backgroundColor: '#FFFFFF',

    borderRadius: 6,

    overflow: 'hidden',

    marginBottom: 8,

    elevation: 2,
  },


  cardPressed: {
    opacity: 0.8,
  },


  /* POSTER */

  poster: {
    flex: 1,

    backgroundColor: '#EE4D2D',

    alignItems: 'center',

    justifyContent: 'center',

    paddingHorizontal: 12,
  },


  /* ICON */

  iconCircle: {
    width: 65,
    height: 65,

    borderRadius: 33,

    backgroundColor: 'rgba(255,255,255,0.18)',

    alignItems: 'center',

    justifyContent: 'center',

    marginBottom: 10,
  },


  /* JUDUL */

  title: {
    color: '#FFFFFF',

    fontSize: 16,

    fontWeight: 'bold',

    textAlign: 'center',
  },


  /* SUBTITLE */

  subtitle: {
    color: '#FFFFFF',

    fontSize: 10,

    textAlign: 'center',

    marginTop: 5,
  },


  /* BUTTON */

  button: {
    backgroundColor: '#FFFFFF',

    paddingHorizontal: 10,

    paddingVertical: 6,

    borderRadius: 4,

    marginTop: 12,
  },


  buttonText: {
    color: '#EE4D2D',

    fontSize: 10,

    fontWeight: 'bold',
  },


  /* INDIKATOR */

  indicatorContainer: {
    height: 16,

    backgroundColor: '#FFFFFF',

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

    gap: 4,
  },


  indicator: {
    width: 5,
    height: 5,

    borderRadius: 3,

    backgroundColor: '#CCCCCC',
  },


  activeIndicator: {
    width: 12,

    backgroundColor: '#EE4D2D',
  },

});