import React from "react";
import { StyleSheet, View, Text, TouchableOpacity, Dimensions } from "react-native";
import { useTheme } from "@/context/theme-context";
import { Image } from "expo-image";
import SectionHeader from "@/components/ui/SectionHeader";
import { Play } from "lucide-react-native";

const { width } = Dimensions.get("window");
const VIDEO_WIDTH = width * 0.8;

interface Video {
  id: string;
  title: string;
  thumbnail: string;
  duration: string;
}

interface VideoGallerySectionProps {
  videos: Video[];
}

export default function VideoGallerySection({ videos }: VideoGallerySectionProps) {
  const { colors } = useTheme();
  
  return (
    <View style={styles.container}>
      <SectionHeader title="Video Highlights" showSeeAll />
      
      <View style={styles.videosContainer}>
        {videos.map((video) => (
          <TouchableOpacity
            key={video.id}
            style={styles.videoCard}
            activeOpacity={0.9}
          >
            <View style={styles.thumbnailContainer}>
              <Image
                source={{ uri: video.thumbnail }}
                style={styles.thumbnail}
                contentFit="cover"
              />
              <View style={[styles.playButton, { backgroundColor: colors.primary }]}>
                <Play size={20} color="#FFFFFF" />
              </View>
              <View style={styles.durationContainer}>
                <Text style={styles.durationText}>{video.duration}</Text>
              </View>
            </View>
            <Text style={[styles.videoTitle, { color: colors.text }]}>
              {video.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  videosContainer: {
    paddingHorizontal: 16,
  },
  videoCard: {
    width: "100%",
    marginBottom: 16,
  },
  thumbnailContainer: {
    width: "100%",
    height: 180,
    borderRadius: 12,
    overflow: "hidden",
    position: "relative",
    marginBottom: 8,
  },
  thumbnail: {
    width: "100%",
    height: "100%",
  },
  playButton: {
    position: "absolute",
    top: "50%",
    left: "50%",
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: "center",
    alignItems: "center",
    marginLeft: -25,
    marginTop: -25,
  },
  durationContainer: {
    position: "absolute",
    bottom: 8,
    right: 8,
    backgroundColor: "rgba(0,0,0,0.7)",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
  },
  durationText: {
    color: "#FFFFFF",
    fontSize: 12,
    fontWeight: "500",
  },
  videoTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
});