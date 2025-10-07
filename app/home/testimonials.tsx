import React from "react";
import { StyleSheet, View, Text, ScrollView } from "react-native";
import { useTheme } from "@/context/theme-context";
import { Image } from "expo-image";
import { testimonials } from "@/constants/homeData";
import { Quote } from "lucide-react-native";

export default function TestimonialsScreen() {
  const { colors } = useTheme();
  
  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Family Wishes
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Heartfelt messages from loved ones for baby Chinna
        </Text>
      </View>
      
      {testimonials.map((testimonial) => (
        <View 
          key={testimonial.id}
          style={[styles.testimonialCard, { backgroundColor: colors.card, borderColor: colors.border }]}
        >
          <View style={styles.testimonialHeader}>
            <Image
              source={{ uri: testimonial.avatar }}
              style={styles.avatar}
              contentFit="cover"
            />
            
            <View style={styles.personInfo}>
              <Text style={[styles.name, { color: colors.text }]}>{testimonial.name}</Text>
              <Text style={[styles.relation, { color: colors.textSecondary }]}>{testimonial.relation}</Text>
            </View>
          </View>
          
          <View style={styles.messageContainer}>
            <Quote size={24} color={colors.primary} style={styles.quoteIcon} />
            <Text style={[styles.message, { color: colors.text }]}>
              {testimonial.message}
            </Text>
          </View>
        </View>
      ))}
      
      <View style={styles.addWishContainer}>
        <Text style={[styles.addWishTitle, { color: colors.text }]}>
          Add Your Wish
        </Text>
        <Text style={[styles.addWishDescription, { color: colors.textSecondary }]}>
          Would you like to add your own special wish for baby Chinna? Contact us to have your message included.
        </Text>
        <View style={[styles.contactInfo, { backgroundColor: colors.primary + "20" }]}>
          <Text style={[styles.contactText, { color: colors.primary }]}>
            Email: wishes@chinnaceremony.com
          </Text>
        </View>
      </View>
    </ScrollView>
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
  testimonialCard: {
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 16,
    padding: 16,
    borderWidth: 1,
  },
  testimonialHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  avatar: {
    width: 50,
    height: 50,
    borderRadius: 25,
  },
  personInfo: {
    marginLeft: 12,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 4,
  },
  relation: {
    fontSize: 14,
    fontWeight: "400",
  },
  messageContainer: {
    position: "relative",
    paddingLeft: 12,
  },
  quoteIcon: {
    position: "absolute",
    top: 0,
    left: 0,
    opacity: 0.3,
  },
  message: {
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 24,
    paddingLeft: 24,
  },
  addWishContainer: {
    marginHorizontal: 16,
    marginTop: 24,
    marginBottom: 40,
  },
  addWishTitle: {
    fontSize: 20,
    fontWeight: "600",
    marginBottom: 8,
  },
  addWishDescription: {
    fontSize: 16,
    fontWeight: "400",
    lineHeight: 24,
    marginBottom: 16,
  },
  contactInfo: {
    padding: 16,
    borderRadius: 12,
    alignItems: "center",
  },
  contactText: {
    fontSize: 16,
    fontWeight: "500",
  },
});