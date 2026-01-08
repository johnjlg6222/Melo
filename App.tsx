/**
 * Melo - When love feels heavy, start with Melo
 * A relationship clarity app
 */

import { useCallback } from 'react';
import { View, StyleSheet, StatusBar } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useFonts } from '@/hooks';
import { RootNavigator } from '@/navigation';
import { colors } from '@/theme';

export default function App() {
  const { fontsLoaded, fontError, onLayoutRootView } = useFonts();

  const onReady = useCallback(async () => {
    await onLayoutRootView();
  }, [onLayoutRootView]);

  // Show nothing while fonts are loading
  if (!fontsLoaded && !fontError) {
    return null;
  }

  return (
    <GestureHandlerRootView style={styles.container}>
      <SafeAreaProvider>
        <StatusBar barStyle="dark-content" backgroundColor={colors.secondary.softSand} />
        <NavigationContainer onReady={onReady}>
          <View style={styles.container} onLayout={onLayoutRootView}>
            <RootNavigator />
          </View>
        </NavigationContainer>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.secondary.softSand,
  },
});
