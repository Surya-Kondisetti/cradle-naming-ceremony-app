import React from "react";
import { StyleSheet, View, Text, ScrollView, TouchableOpacity } from "react-native";
import { useTheme } from "@/context/theme-context";
import { Image } from "expo-image";
import SectionHeader from "@/components/ui/SectionHeader";

interface PhotoBoothCategory {
  id: string;
  title: string;
  images: string[];
}

interface PhotoBoothSectionProps {
  photoBooth: PhotoBoothCategory[];
}

export default function PhotoBoothSection({ photoBooth }: PhotoBoothSectionProps) {
  const { colors } = useTheme();
  
  return (
    <View style={styles.container}>
      <SectionHeader title="Photo Booth Memories" />
      
      {photoBooth.map((category) => (
        <View key={category.id} style={styles.categoryContainer}>
          <Text style={[styles.categoryTitle, { color: colors.text }]}>
            {category.title}
          </Text>
          
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.imagesContainer}
          >
            {category.images.map((image, index) => (
              <TouchableOpacity
                key={index}
                style={styles.imageContainer}
                activeOpacity={0.9}
              >
                <Image
                  source={{ uri: image }}
                  style={styles.image}
                  contentFit="cover"
                />
              </TouchableOpacity>
            ))}
          </ScrollView>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 24,
    marginBottom: 24,
  },
  categoryContainer: {
    marginBottom: 16,
  },
  categoryTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  imagesContainer: {
    paddingHorizontal: 16,
  },
  imageContainer: {
    width: 120,
    height: 120,
    borderRadius: 12,
    overflow: "hidden",
    marginRight: 12,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});