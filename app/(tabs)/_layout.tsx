import React from "react";
import { Tabs } from "expo-router";
import { Platform } from "react-native";
import { Home, Image, MapPin, Settings, MessageCircle } from "lucide-react-native";
import { useTheme } from "@/context/theme-context";
import { BlurView } from "expo-blur";
import { Pressable, StyleSheet, View } from "react-native";
import { useRouter } from "expo-router";

export default function TabLayout() {
  const { theme, colors } = useTheme();
  const router = useRouter();

  return (
    <>
      <Tabs
        screenOptions={{
          tabBarActiveTintColor: colors.primary,
          tabBarInactiveTintColor: colors.textSecondary,
          tabBarStyle: {
            backgroundColor: colors.background,
            borderTopColor: colors.border,
            height: 60,
            paddingBottom: 8,
          },
          headerStyle: {
            backgroundColor: colors.background,
          },
          headerTintColor: colors.text,
          tabBarLabelStyle: {
            fontSize: 12,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Home",
            tabBarIcon: ({ color }) => <Home size={22} color={color} />,
          }}
        />
        <Tabs.Screen
          name="gallery"
          options={{
            title: "Gallery",
            tabBarIcon: ({ color }) => <Image size={22} color={color} />,
          }}
        />
        <Tabs.Screen
          name="invitation"
          options={{
            title: "Invitation",
            tabBarIcon: ({ color }) => <MapPin size={22} color={color} />,
          }}
        />
        <Tabs.Screen
          name="settings"
          options={{
            title: "Settings",
            tabBarIcon: ({ color }) => <Settings size={22} color={color} />,
          }}
        />
      </Tabs>

      {/* Floating Chat Button */}
      <View style={styles.floatingButtonContainer}>
        {Platform.OS !== "web" ? (
          <BlurView intensity={80} style={styles.blurContainer} tint={theme === "dark" ? "dark" : "light"}>
            <Pressable
              style={[styles.floatingButton, { backgroundColor: colors.primary }]}
              onPress={() => router.push("/chat")}
            >
              <MessageCircle size={24} color="#fff" />
            </Pressable>
          </BlurView>
        ) : (
          <View style={[styles.blurContainer, { backgroundColor: colors.card }]}>
            <Pressable
              style={[styles.floatingButton, { backgroundColor: colors.primary }]}
              onPress={() => router.push("/chat")}
            >
              <MessageCircle size={24} color="#fff" />
            </Pressable>
          </View>
        )}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  floatingButtonContainer: {
    position: "absolute",
    bottom: 80,
    right: 20,
    zIndex: 999,
  },
  blurContainer: {
    borderRadius: 30,
    overflow: "hidden",
    padding: 5,
  },
  floatingButton: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },
});