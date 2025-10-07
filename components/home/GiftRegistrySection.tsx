import React from "react";
import { StyleSheet, View, Text, TouchableOpacity } from "react-native";
import { useTheme } from "@/context/theme-context";
import SectionHeader from "@/components/ui/SectionHeader";
import { Gift, ChevronRight } from "lucide-react-native";

interface GiftItem {
  id: string;
  category: string;
  items: string[];
}

interface GiftRegistrySectionProps {
  giftRegistry: GiftItem[];
  onViewAllPress: () => void;
}

export default function GiftRegistrySection({ giftRegistry, onViewAllPress }: GiftRegistrySectionProps) {
  const { colors } = useTheme();
  
  return (
    <View style={styles.container}>
      <SectionHeader title="Gift Registry" showSeeAll onSeeAllPress={onViewAllPress} />
      
      <View style={styles.categoriesContainer}>
        {giftRegistry.map((category) => (
          <TouchableOpacity
            key={category.id}
            style={[styles.categoryCard, { backgroundColor: colors.card, borderColor: colors.border }]}
            activeOpacity={0.8}
            onPress={onViewAllPress}
          >
            <View style={[styles.iconContainer, { backgroundColor: colors.primary + "20" }]}>
              <Gift size={20} color={colors.primary} />
            </View>
            
            <View style={styles.categoryContent}>
              <Text style={[styles.categoryTitle, { color: colors.text }]}>
                {category.category}
              </Text>
              <Text style={[styles.categoryItemCount, { color: colors.textSecondary }]}>
                {category.items.length} items
              </Text>
            </View>
            
            <ChevronRight size={20} color={colors.textSecondary} />
          </TouchableOpacity>
        ))}
      </View>
      
      <View style={styles.noteContainer}>
        <Text style={[styles.noteText, { color: colors.textSecondary }]}>
          Your presence is the greatest gift. If you wish to bring something, please check our registry for ideas.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
  },
  categoryCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: "center",
    alignItems: "center",
  },
  categoryContent: {
    flex: 1,
    marginLeft: 12,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  categoryItemCount: {
    fontSize: 14,
    fontWeight: "400",
  },
  noteContainer: {
    paddingHorizontal: 16,
    marginTop: 8,
  },
  noteText: {
    fontSize: 14,
    fontWeight: "400",
    fontStyle: "italic",
    textAlign: "center",
    lineHeight: 20,
  },
});