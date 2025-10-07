import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { useTheme } from "@/context/theme-context";
import { Image } from "expo-image";
import { Quote } from "lucide-react-native";

interface TestimonialCardProps {
  name: string;
  relation: string;
  message: string;
  avatar: string;
}

export default function TestimonialCard({ name, relation, message, avatar }: TestimonialCardProps) {
  const { colors } = useTheme();
  
  return (
    <View style={[styles.card, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.quoteIconContainer}>
        <Quote size={20} color={colors.primary} />
      </View>
      
      <Text style={[styles.message, { color: colors.text }]}>
        {message}
      </Text>
      
      <View style={styles.footer}>
        <Image
          source={{ uri: avatar }}
          style={styles.avatar}
          contentFit="cover"
        />
        
        <View style={styles.personInfo}>
          <Text style={[styles.name, { color: colors.text }]}>{name}</Text>
          <Text style={[styles.relation, { color: colors.textSecondary }]}>{relation}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: 280,
    padding: 16,
    borderRadius: 16,
    marginRight: 16,
    borderWidth: 1,
  },
  quoteIconContainer: {
    marginBottom: 12,
  },
  message: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
    marginBottom: 16,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
  },
  personInfo: {
    marginLeft: 12,
  },
  name: {
    fontSize: 14,
    fontWeight: "600",
  },
  relation: {
    fontSize: 12,
    fontWeight: "400",
  },
});