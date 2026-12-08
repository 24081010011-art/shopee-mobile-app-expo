import React from 'react';

import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Ionicons } from '@expo/vector-icons';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import SplashScreen from './screens/SplashScreen';
import LoginScreen from './screens/LoginScreen';
import HomeScreen from './screens/HomeScreen';
import DealsScreen from './screens/DealsScreen';
import NotificationScreen from './screens/NotificationScreen';
import ProfileScreen from './screens/ProfileScreen';
import PersonalDataScreen from './screens/PersonalDataScreen';
import SearchScreen from './screens/SearchScreen';
import ProductDetailScreen from './screens/ProductDetailScreen';
import RegisterScreen from './screens/RegisterScreen';

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function MainTabs() {
  const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,

        tabBarActiveTintColor: '#EE4D2D',
        tabBarInactiveTintColor: '#999999',

        tabBarStyle: {
          height: 55 + insets.bottom,
          paddingTop: 5,
          paddingBottom: insets.bottom + 5,
        },

        tabBarLabelStyle: {
          fontSize: 11,
        },

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === 'Beranda') {
            iconName = 'home';
          } else if (route.name === 'Deals') {
            iconName = 'pricetag';
          } else if (route.name === 'Notifikasi') {
            iconName = 'notifications';
          } else if (route.name === 'Saya') {
            iconName = 'person';
          }

          return <Ionicons name={iconName} size={size} color={color} />;
        },
      })}>
      <Tab.Screen name="Beranda" component={HomeScreen} />

      <Tab.Screen name="Deals" component={DealsScreen} />

      <Tab.Screen name="Notifikasi" component={NotificationScreen} />

      <Tab.Screen name="Saya" component={ProfileScreen} />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}>
        <Stack.Screen name="Splash" component={SplashScreen} />

        <Stack.Screen name="Login" component={LoginScreen} />

        <Stack.Screen name="MainTabs" component={MainTabs} />

        <Stack.Screen name="PersonalData" component={PersonalDataScreen} />

        <Stack.Screen name="Search" component={SearchScreen} />

        <Stack.Screen name="ProductDetail" component={ProductDetailScreen} />

        <Stack.Screen name="Register" component={RegisterScreen}
          options={{
            headerShown: false,
          }}
        />

      </Stack.Navigator>
    </NavigationContainer>
  );
}
