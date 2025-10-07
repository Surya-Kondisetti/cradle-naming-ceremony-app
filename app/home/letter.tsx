import React from "react";
import { StyleSheet, View, Text, ScrollView, Image } from "react-native";
import { useTheme } from "@/context/theme-context";
import { letterToMummy } from "@/constants/homeData";

export default function LetterScreen() {
  const { colors } = useTheme();
  
  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Image
          source={{ uri: "https://images.unsplash.com/photo-1492725764893-90b379c2b6e7?q=80&w=2940&auto=format&fit=crop" }}
          style={styles.image}
        />
      </View>
      
      <View style={[styles.letterContainer, { backgroundColor: colors.card }]}>
        <Text style={[styles.letterText, { color: colors.text }]}>
          {letterToMummy.split("\n").map((line, index) => (
            <Text key={index}>
              {line}
              {index < letterToMummy.split("\n").length - 1 && "\n\n"}
            </Text>
          ))}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    width: "100%",
    height: 200,
  },
  image: {
    width: "100%",
    height: "100%",
  },
  letterContainer: {
    margin: 16,
    padding: 24,
    borderRadius: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  letterText: {
    fontSize: 16,
    fontFamily: "Montserrat-Regular",
    lineHeight: 24,
  },
});