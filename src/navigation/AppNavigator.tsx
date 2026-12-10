import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { colors } from '../theme/colors';

import HomeScreen from '../screens/HomeScreen';
import DirectoryScreen from '../screens/DirectoryScreen';
import ContactsScreen from '../screens/ContactsScreen';
import MessagesScreen from '../screens/MessagesScreen';
import SearchScreen from '../screens/SearchScreen';
import EventsScreen from '../screens/EventsScreen';
import FacilitiesScreen from '../screens/FacilitiesScreen';
import BirthdayScreen from '../screens/BirthdayScreen';
import AnniversaryScreen from '../screens/AnniversaryScreen';
import DirectorsScreen from '../screens/DirectorsScreen';
import FoundersScreen from '../screens/FoundersScreen';
import EmployeesScreen from '../screens/EmployeesScreen';
import AffiliatedScreen from '../screens/AffiliatedScreen';
import SettingsScreen from '../screens/SettingsScreen';
import PlaceholderScreen from '../screens/PlaceholderScreen';

const Stack = createNativeStackNavigator();

const headerOptions = {
  headerStyle: {
    backgroundColor: colors.primary,
  },
  headerTintColor: '#fff',
  headerTitleStyle: {
    fontWeight: '600' as const,
    fontSize: 18,
  },
  headerBackTitleVisible: false,
};

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={headerOptions}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen name="Directory" component={DirectoryScreen} options={{ title: 'Directory' }} />
        <Stack.Screen name="Contacts" component={ContactsScreen} options={{ title: 'Contacts' }} />
        <Stack.Screen name="Messages" component={MessagesScreen} options={{ title: 'Message' }} />
        <Stack.Screen
          name="Search"
          component={SearchScreen}
          options={{ headerShown: false, presentation: 'transparentModal' }}
        />
        <Stack.Screen name="Events" component={EventsScreen} options={{ title: 'Events' }} />
        <Stack.Screen name="Facilities" component={FacilitiesScreen} options={{ title: 'Facilities' }} />
        <Stack.Screen name="Birthday" component={BirthdayScreen} options={{ title: 'Birthday Today' }} />
        <Stack.Screen name="Anniversary" component={AnniversaryScreen} options={{ title: 'Anniversary Today' }} />
        <Stack.Screen name="Directors" component={DirectorsScreen} options={{ title: 'Board of Directors' }} />
        <Stack.Screen name="Founders" component={FoundersScreen} options={{ title: 'Founders' }} />
        <Stack.Screen name="Employees" component={EmployeesScreen} options={{ title: 'Employees' }} />
        <Stack.Screen name="Affiliated" component={AffiliatedScreen} options={{ title: 'Affiliated Clubs' }} />
        <Stack.Screen name="Settings" component={SettingsScreen} options={{ title: 'Settings' }} />
        <Stack.Screen
          name="Profile"
          component={PlaceholderScreen}
          options={{ title: 'My Profile' }}
          initialParams={{ title: 'My Profile' }}
        />
        <Stack.Screen
          name="Statement"
          component={PlaceholderScreen}
          options={{ title: 'A/C Statement' }}
          initialParams={{ title: 'A/C Statement' }}
        />
        <Stack.Screen
          name="CheckIn"
          component={PlaceholderScreen}
          options={{ title: 'Check In' }}
          initialParams={{ title: 'Check In' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
