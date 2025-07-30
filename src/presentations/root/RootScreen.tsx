import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import ProductScreen from '@screens/products/ProductScreen';
import MapScreen from '@screens/map/MapScreen';
import NotificationsScreen from '@screens/notifications/NotificationScreen';
import ProfileScreen from '@screens/profile/ProfileScreen';
import { Routes } from '@shared/enums/routes';

const Tab = createBottomTabNavigator();

export default function RootTabs() {
  return (
    <Tab.Navigator initialRouteName={Routes.Products}>
      <Tab.Screen
        name={Routes.Products}
        component={ProductScreen}
        options={{ tabBarLabel: 'Products' }}
      />
      <Tab.Screen
        name={Routes.Map}
        component={MapScreen}
        options={{ tabBarLabel: 'Map' }}
      />
      <Tab.Screen
        name={Routes.Notifcations}
        component={NotificationsScreen}
        options={{ tabBarLabel: 'Notifications' }}
      />
      <Tab.Screen
        name={Routes.Profile}
        component={ProfileScreen}
        options={{ tabBarLabel: 'Profile' }}
      />
    </Tab.Navigator>
  );
}
