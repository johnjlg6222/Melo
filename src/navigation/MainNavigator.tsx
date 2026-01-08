/**
 * Main Tab Navigator - Post-paywall main app navigation
 */

import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { View, StyleSheet } from 'react-native';
import type { MainTabParamList } from './types';
import { colors, sizes } from '@/theme';

// Import screens (will be created later)
import DashboardScreen from '@/screens/main/DashboardScreen';
import ReportScreen from '@/screens/main/ReportScreen';
import JournalScreen from '@/screens/main/JournalScreen';
import CoachScreen from '@/screens/main/CoachScreen';
import ProfileScreen from '@/screens/main/ProfileScreen';

const Tab = createBottomTabNavigator<MainTabParamList>();

// Placeholder icon component (will be replaced with proper icons)
function TabIcon({ focused, name }: { focused: boolean; name: string }) {
  const iconColors = {
    Dashboard: focused ? colors.accent.coral : colors.text.tertiary,
    Report: focused ? colors.accent.coral : colors.text.tertiary,
    Journal: focused ? colors.accent.coral : colors.text.tertiary,
    Coach: focused ? colors.accent.coral : colors.text.tertiary,
    Profile: focused ? colors.accent.coral : colors.text.tertiary,
  };

  return (
    <View
      style={[
        styles.iconContainer,
        { backgroundColor: focused ? colors.accent.coral + '20' : 'transparent' },
      ]}
    >
      <View
        style={[
          styles.iconPlaceholder,
          { backgroundColor: iconColors[name as keyof typeof iconColors] },
        ]}
      />
    </View>
  );
}

export function MainNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.accent.coral,
        tabBarInactiveTintColor: colors.text.tertiary,
        tabBarLabelStyle: styles.tabBarLabel,
      }}
      initialRouteName="Dashboard"
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardScreen}
        options={{
          tabBarLabel: 'Home',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} name="Dashboard" />,
        }}
      />
      <Tab.Screen
        name="Report"
        component={ReportScreen}
        options={{
          tabBarLabel: 'Report',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} name="Report" />,
        }}
      />
      <Tab.Screen
        name="Journal"
        component={JournalScreen}
        options={{
          tabBarLabel: 'Journal',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} name="Journal" />,
        }}
      />
      <Tab.Screen
        name="Coach"
        component={CoachScreen}
        options={{
          tabBarLabel: 'Melo',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} name="Coach" />,
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
        options={{
          tabBarLabel: 'Profile',
          tabBarIcon: ({ focused }) => <TabIcon focused={focused} name="Profile" />,
        }}
      />
    </Tab.Navigator>
  );
}

const styles = StyleSheet.create({
  tabBar: {
    height: sizes.tabBarHeight,
    backgroundColor: colors.secondary.cream,
    borderTopColor: colors.ui.borderLight,
    borderTopWidth: 1,
    paddingTop: 8,
    paddingBottom: 20,
  },
  tabBarLabel: {
    fontSize: 11,
    fontWeight: '500',
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  iconPlaceholder: {
    width: 24,
    height: 24,
    borderRadius: 12,
  },
});

export default MainNavigator;
