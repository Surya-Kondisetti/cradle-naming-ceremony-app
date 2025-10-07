import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { useTheme } from "@/context/theme-context";
import { Hotel, Car, Shirt, Gift, Utensils, Info } from "lucide-react-native";

interface GuestInfoCardProps {
  title: string;
  description: string;
  icon: string;
}

export default function GuestInfoCard({ title, description, icon }: GuestInfoCardProps) {
  const { colors } = useTheme();
  
  const getIcon = () => {
    switch (icon) {
      case "hotel":
        return <Hotel size={24} color={colors.primary} />;
      case "car":
        return <Car size={24} color={colors.primary} />;
      case "shirt":
        return <Shirt size={24} color={colors.primary} />;
      case "gift":
        return <Gift size={24} color={colors.primary} />;
      case "utensils":
        return <Utensils size={24} color={colors.primary} />;
      default:
        return <Info size={24} color={colors.primary} />;
    }
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.iconContainer}>
        {getIcon()}
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>{title}</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          {description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  iconContainer: {
    marginRight: 16,
  },
  content: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
});