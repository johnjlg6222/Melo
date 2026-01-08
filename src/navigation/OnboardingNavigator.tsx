/**
 * Onboarding Navigator - Manages the 11-screen onboarding funnel
 */

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import type { OnboardingStackParamList } from './types';

// Import screens (will be created later)
import PromiseScreen from '@/screens/onboarding/PromiseScreen';
import HookScreen from '@/screens/onboarding/HookScreen';
import DurationScreen from '@/screens/onboarding/DurationScreen';
import PartnerNameScreen from '@/screens/onboarding/PartnerNameScreen';
import StatusScreen from '@/screens/onboarding/StatusScreen';
import ValidationScreen from '@/screens/onboarding/ValidationScreen';
import PainPointsScreen from '@/screens/onboarding/PainPointsScreen';
import MirrorScreen from '@/screens/onboarding/MirrorScreen';
import VisionScreen from '@/screens/onboarding/VisionScreen';
import AnalysisScreen from '@/screens/onboarding/AnalysisScreen';
import PaywallScreen from '@/screens/onboarding/PaywallScreen';

const Stack = createNativeStackNavigator<OnboardingStackParamList>();

export function OnboardingNavigator() {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        gestureEnabled: true,
        contentStyle: { backgroundColor: 'transparent' },
      }}
      initialRouteName="Promise"
    >
      <Stack.Screen name="Promise" component={PromiseScreen} />
      <Stack.Screen name="Hook" component={HookScreen} />
      <Stack.Screen name="Duration" component={DurationScreen} />
      <Stack.Screen name="PartnerName" component={PartnerNameScreen} />
      <Stack.Screen name="Status" component={StatusScreen} />
      <Stack.Screen name="Validation" component={ValidationScreen} />
      <Stack.Screen name="PainPoints" component={PainPointsScreen} />
      <Stack.Screen name="Mirror" component={MirrorScreen} />
      <Stack.Screen name="Vision" component={VisionScreen} />
      <Stack.Screen name="Analysis" component={AnalysisScreen} />
      <Stack.Screen name="PaywallScreen" component={PaywallScreen} />
    </Stack.Navigator>
  );
}

export default OnboardingNavigator;
