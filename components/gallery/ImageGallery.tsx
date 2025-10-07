import React from "react";
import { StyleSheet, View, FlatList, Dimensions, Pressable } from "react-native";
import { Image } from "expo-image";
import SectionHeader from "@/components/ui/SectionHeader";

const { width } = Dimensions.get("window");
const ITEM_WIDTH = width * 0.8;
const SPACING = 10;

interface ImageGalleryProps {
  title: string;
  images: string[];
  onImagePress?: (index: number) => void;
}

export default function ImageGallery({ title, images, onImagePress }: ImageGalleryProps) {
  const renderItem = ({ item, index }: { item: string; index: number }) => {
    return (
      <Pressable 
        style={styles.imageContainer}
        onPress={() => onImagePress && onImagePress(index)}
      >
        <Image
          source={{ uri: item }}
          style={styles.image}
          contentFit="cover"
          transition={300}
        />
      </Pressable>
    );
  };

  return (
    <View style={styles.container}>
      <SectionHeader title={title} />
      <FlatList
        data={images}
        renderItem={renderItem}
        keyExtractor={(_, index) => index.toString()}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={styles.list}
        snapToInterval={ITEM_WIDTH + SPACING}
        decelerationRate="fast"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  list: {
    paddingHorizontal: 16,
  },
  imageContainer: {
    width: ITEM_WIDTH,
    height: 200,
    marginRight: SPACING,
    borderRadius: 16,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  image: {
    width: "100%",
    height: "100%",
  },
});