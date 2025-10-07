import React from "react";
import { StyleSheet, View, Text, ScrollView, Image } from "react-native";
import { useLocalSearchParams } from "expo-router";
import { useTheme } from "@/context/theme-context";
import { categories } from "@/constants/homeData";

export default function CardDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { colors } = useTheme();
  
  const category = categories.find((cat) => cat.id === id);
  
  if (!category) {
    return (
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Text style={[styles.errorText, { color: colors.text }]}>
          Category not found
        </Text>
      </View>
    );
  }
  
  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <Image
        source={{ uri: category.details.imageUrl }}
        style={styles.image}
      />
      
      <View style={styles.content}>
        <Text style={[styles.title, { color: colors.text }]}>
          {category.details.title}
        </Text>
        
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          {category.details.description}
        </Text>
        
        <View style={styles.divider} />
        
        {category.details.content.map((paragraph, index) => (
          <View key={index} style={styles.paragraph}>
            <View style={[styles.bullet, { backgroundColor: colors.primary }]} />
            <Text style={[styles.paragraphText, { color: colors.text }]}>
              {paragraph}
            </Text>
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  image: {
    width: "100%",
    height: 250,
  },
  content: {
    padding: 16,
  },
  title: {
    fontSize: 24,
    fontFamily: "Montserrat-Bold",
    marginBottom: 8,
  },
  description: {
    fontSize: 16,
    fontFamily: "Montserrat-Regular",
    lineHeight: 24,
    marginBottom: 16,
  },
  divider: {
    height: 1,
    backgroundColor: "#E5E7EB",
    marginVertical: 16,
  },
  paragraph: {
    flexDirection: "row",
    marginBottom: 16,
  },
  bullet: {
    width: 8,
    height: 8,
    borderRadius: 4,
    marginTop: 6,
    marginRight: 12,
  },
  paragraphText: {
    flex: 1,
    fontSize: 16,
    fontFamily: "Montserrat-Regular",
    lineHeight: 24,
  },
  errorText: {
    fontSize: 18,
    fontFamily: "Montserrat-Medium",
    textAlign: "center",
    marginTop: 24,
  },
});