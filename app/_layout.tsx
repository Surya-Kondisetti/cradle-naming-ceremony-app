import { Stack } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { Platform } from "react-native";
import { ThemeProvider } from "@/context/theme-context";
import { ErrorBoundary } from "./error-boundary";

export const unstable_settings = {
  initialRouteName: "(tabs)",
};

// Prevent the splash screen from auto-hiding before asset loading is complete.
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  useEffect(() => {
    // Hide the splash screen after a delay
    const hideSplashScreen = async () => {
      await SplashScreen.hideAsync();
    };
    
    hideSplashScreen();
  }, []);

  return (
    <ErrorBoundary>
      <ThemeProvider>
        <RootLayoutNav />
      </ThemeProvider>
    </ErrorBoundary>
  );
}

function RootLayoutNav() {
  return (
    <Stack
      screenOptions={{
        headerBackTitle: "Back",
      }}
    >
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ presentation: "modal" }} />
      <Stack.Screen name="home/card-details" options={{ title: "Details" }} />
      <Stack.Screen name="home/letter" options={{ title: "Letter to Mummy" }} />
      <Stack.Screen name="home/testimonials" options={{ title: "Family Wishes" }} />
      <Stack.Screen name="home/gift-registry" options={{ title: "Gift Registry" }} />
      <Stack.Screen name="invitation/map" options={{ title: "Location" }} />
      <Stack.Screen name="invitation/games/rock-paper-scissors" options={{ title: "Rock Paper Scissors" }} />
      <Stack.Screen name="invitation/games/memory" options={{ title: "Memory Game" }} />
      <Stack.Screen name="invitation/games/balloon-pop" options={{ title: "Balloon Pop" }} />
      <Stack.Screen name="invitation/games/lullaby-match" options={{ title: "Lullaby Match" }} />
      <Stack.Screen name="invitation/games/baby-name-scramble" options={{ title: "Baby Name Scramble" }} />
      <Stack.Screen name="chat" options={{ title: "Chat with Chinna" }} />
    </Stack>
  );
}