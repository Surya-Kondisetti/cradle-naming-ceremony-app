import React, { createContext, useContext, useState, useEffect } from "react";
import { useColorScheme } from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

type Theme = "light" | "dark" | "system";

interface ThemeColors {
  background: string;
  text: string;
  textSecondary: string;
  primary: string;
  secondary: string;
  card: string;
  border: string;
  success: string;
  error: string;
}

interface ThemeContextType {
  theme: Theme;
  colors: ThemeColors;
  setTheme: (theme: Theme) => void;
  isDark: boolean;
  setPrimaryColor: (color: string) => void;
}

const createColors = (isDark: boolean, primaryColor: string = "#FF6B8B"): ThemeColors => ({
  background: isDark ? "#121212" : "#FFFFFF",
  text: isDark ? "#F3F4F6" : "#1A1A1A",
  textSecondary: isDark ? "#9CA3AF" : "#6B7280",
  primary: primaryColor,
  secondary: "#8B5CF6",
  card: isDark ? "#1E1E1E" : "#F5F5F7",
  border: isDark ? "#2D2D2D" : "#E5E7EB",
  success: "#10B981",
  error: "#EF4444",
});

const ThemeContext = createContext<ThemeContextType>({
  theme: "system",
  colors: createColors(false),
  setTheme: () => {},
  isDark: false,
  setPrimaryColor: () => {},
});

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const colorScheme = useColorScheme();
  const [theme, setThemeState] = useState<Theme>("system");
  const [primaryColor, setPrimaryColorState] = useState<string>("#FF6B8B");
  
  useEffect(() => {
    // Load saved theme preference and primary color
    const loadPreferences = async () => {
      try {
        const savedTheme = await AsyncStorage.getItem("theme");
        if (savedTheme) {
          setThemeState(savedTheme as Theme);
        }
        
        const savedColor = await AsyncStorage.getItem("appColor");
        if (savedColor) {
          setPrimaryColorState(savedColor);
        }
      } catch (error) {
        console.error("Failed to load theme preferences:", error);
      }
    };
    
    loadPreferences();
  }, []);
  
  const setTheme = async (newTheme: Theme) => {
    setThemeState(newTheme);
    try {
      await AsyncStorage.setItem("theme", newTheme);
    } catch (error) {
      console.error("Failed to save theme:", error);
    }
  };
  
  const setPrimaryColor = async (color: string) => {
    setPrimaryColorState(color);
    try {
      await AsyncStorage.setItem("appColor", color);
    } catch (error) {
      console.error("Failed to save primary color:", error);
    }
  };
  
  // Determine if we should use dark mode
  const isDark = 
    theme === "dark" || (theme === "system" && colorScheme === "dark");
  
  // Get the appropriate colors based on the theme and primary color
  const colors = createColors(isDark, primaryColor);
  
  return (
    <ThemeContext.Provider value={{ theme, colors, setTheme, isDark, setPrimaryColor }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);