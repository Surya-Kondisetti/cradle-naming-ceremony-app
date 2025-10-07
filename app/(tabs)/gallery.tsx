import ImageGallery from "@/components/gallery/ImageGallery";
import PhotoBoothSection from "@/components/gallery/PhotoBoothSection";
import SectionHeader from "@/components/ui/SectionHeader";
import { galleryCategories, photoBooth } from "@/constants/galleryData";
import { useTheme } from "@/context/theme-context";
import { Image } from "expo-image";
import { X } from "lucide-react-native";
import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

export default function GalleryScreen() {
  const { colors } = useTheme();
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  
  const handleImagePress = (images: string[], index: number) => {
    setSelectedImage(images[index]);
  };
  
  const closeImageViewer = () => {
    setSelectedImage(null);
  };
  
  return (
    <>
      <ScrollView 
        style={[styles.container, { backgroundColor: colors.background }]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={[styles.title, { color: colors.text }]}>
            Precious Moments
          </Text>
          <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
            Capturing beautiful memories of Chinna's special day
          </Text>
        </View>
        
        <View style={styles.featuredImageContainer}>
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?q=80&w=2874&auto=format&fit=crop" }}
            style={styles.featuredImage}
            contentFit="cover"
          />
          <View style={[styles.featuredImageOverlay, { backgroundColor: colors.primary + "80" }]}>
            <Text style={styles.featuredImageText}>Chinna's Special Day</Text>
          </View>
        </View>
        
     
        
        {galleryCategories.map((category, index) => (
          <ImageGallery
            key={index}
            title={category.title}
            images={category.images}
            onImagePress={(index) => handleImagePress(category.images, index)}
          />
        ))}
        
        <PhotoBoothSection photoBooth={photoBooth} />
        
        <View style={styles.uploadSection}>
          <SectionHeader title="Share Your Photos" />
          <View style={[styles.uploadContainer, { backgroundColor: colors.card, borderColor: colors.border }]}>
            <Text style={[styles.uploadText, { color: colors.text }]}>
              Have photos from the ceremony? Share them with us!
            </Text>
            <TouchableOpacity 
              style={[styles.uploadButton, { backgroundColor: colors.primary }]}
              activeOpacity={0.8}
            >
              <Text style={styles.uploadButtonText}>Upload Photos</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.footer}>
          <Text style={[styles.footerText, { color: colors.textSecondary }]}>
            More memories to be added soon...
          </Text>
        </View>
      </ScrollView>
      
      {selectedImage && (
        <View style={[styles.imageViewerContainer, { backgroundColor: "rgba(0,0,0,0.9)" }]}>
          <TouchableOpacity style={styles.closeButton} onPress={closeImageViewer}>
            <X size={24} color="#FFFFFF" />
          </TouchableOpacity>
          <Image
            source={{ uri: selectedImage }}
            style={styles.fullImage}
            contentFit="contain"
          />
        </View>
      )}
    </>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 24,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 22,
  },
  featuredImageContainer: {
    width: "100%",
    height: 200,
    marginBottom: 24,
    position: "relative",
  },
  featuredImage: {
    width: "100%",
    height: "100%",
  },
  featuredImageOverlay: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    padding: 16,
  },
  featuredImageText: {
    color: "#FFFFFF",
    fontSize: 20,
    fontWeight: "700",
  },
  uploadSection: {
    marginTop: 24,
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  uploadContainer: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: "center",
  },
  uploadText: {
    fontSize: 16,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 16,
  },
  uploadButton: {
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  uploadButtonText: {
    color: "#FFFFFF",
    fontSize: 16,
    fontWeight: "600",
  },
  footer: {
    marginTop: 16,
    marginBottom: 40,
    alignItems: "center",
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
  },
  imageViewerContainer: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: "center",
    alignItems: "center",
    zIndex: 1000,
  },
  fullImage: {
    width: "90%",
    height: "80%",
  },
  closeButton: {
    position: "absolute",
    top: 40,
    right: 20,
    zIndex: 1001,
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
});