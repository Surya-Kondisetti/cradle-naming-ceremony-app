import BannerSlider from "@/components/home/BannerSlider";
import CategoryCard from "@/components/home/CategoryCard";
import CountdownTimer from "@/components/home/CountdownTimer";
import GiftRegistrySection from "@/components/home/GiftRegistrySection";
import TestimonialCard from "@/components/home/TestimonialCard";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { bannerImages, categories, giftRegistry, journeySections, testimonials } from "@/constants/homeData";
import { useTheme } from "@/context/theme-context";
import { useRouter } from "expo-router";
import { Gift, Heart, Mail, PartyPopper, Pen, Scroll, Sparkles } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export default function HomeScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [timeRemaining, setTimeRemaining] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });
  
  // Set ceremony date (example: November 15, 2023)
  const ceremonyDate = new Date(2023, 10, 15, 10, 0, 0);
  
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const difference = ceremonyDate.getTime() - now.getTime();
      
      if (difference <= 0) {
        clearInterval(interval);
        setTimeRemaining({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0
        });
        return;
      }
      
      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);
      
      setTimeRemaining({ days, hours, minutes, seconds });
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case "heart":
        return <Heart size={20} color={colors.primary} />;
      case "pen":
        return <Pen size={20} color={colors.primary} />;
      case "sparkles":
        return <Sparkles size={20} color={colors.primary} />;
      case "scroll":
        return <Scroll size={20} color={colors.primary} />;
      case "party-popper":
        return <PartyPopper size={20} color={colors.primary} />;
      default:
        return <Heart size={20} color={colors.primary} />;
    }
  };
  
  const handleCategoryPress = (id: string) => {
    router.push({
      pathname: "/home/card-details",
      params: { id }
    });
  };
  
  return (
    <ScrollView 
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          Welcome to Chinna's
        </Text>
        <Text style={[styles.subtitle, { color: colors.primary }]}>
          Cradle & Naming Ceremony
        </Text>
      </View>
      
      <BannerSlider images={bannerImages} />
      
      <CountdownTimer timeRemaining={timeRemaining} />
      
      <View style={styles.categoriesSection}>
        <SectionHeader title="Ceremony Highlights" />
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.categoriesContainer}
        >
          {categories.map((category) => (
            <CategoryCard
              key={category.id}
              title={category.title}
              icon={getCategoryIcon(category.icon)}
              onPress={() => handleCategoryPress(category.id)}
            />
          ))}
        </ScrollView>
      </View>
      
      <View style={styles.letterSection}>
        <Card
          title="Letter to Mummy"
          description="A special message from baby Chinna to Mummy"
          imageUrl="https://videos.openai.com/vg-assets/assets%2Ftask_01jtdft8rtf72r18ksssgbkwdn%2F1746357081_img_1.webp?st=2025-05-04T09%3A21%3A50Z&se=2025-05-10T10%3A21%3A50Z&sks=b&skt=2025-05-04T09%3A21%3A50Z&ske=2025-05-10T10%3A21%3A50Z&sktid=a48cca56-e6da-484e-a814-9c849652bcb3&skoid=8ebb0df1-a278-4e2e-9c20-f2d373479b3a&skv=2019-02-02&sv=2018-11-09&sr=b&sp=r&spr=https%2Chttp&sig=qFPjS8uVA50cjVvM6jcEBuAxnflgXASvrYAKTAccJp4%3D&az=oaivgprodscus"
          icon={<Mail size={24} color={colors.primary} />}
          onPress={() => router.push("/home/letter")}
          style={styles.letterCard}
        />
      </View>
      
      <View style={styles.testimonialSection}>
        <SectionHeader title="Family Wishes" showSeeAll onSeeAllPress={() => router.push("/home/testimonials")} />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.testimonialContainer}
        >
          {testimonials.map((testimonial) => (
            <TestimonialCard
              key={testimonial.id}
              name={testimonial.name}
              relation={testimonial.relation}
              message={testimonial.message}
              avatar={testimonial.avatar}
            />
          ))}
        </ScrollView>
      </View>
      
      <GiftRegistrySection 
        giftRegistry={giftRegistry} 
        onViewAllPress={() => router.push("/home/gift-registry")}
      />
      
      <View style={styles.journeySection}>
        <SectionHeader title="My Journey Begins" />
        {journeySections.map((section, index) => (
          <View 
            key={index} 
            style={[
              styles.journeyItem, 
              { borderColor: colors.border }
            ]}
          >
            <Text style={[styles.journeyTitle, { color: colors.text }]}>
              {section.title}
            </Text>
            <Text style={[styles.journeyContent, { color: colors.textSecondary }]}>
              {section.content}
            </Text>
          </View>
        ))}
      </View>
      
      <View style={styles.invitationSection}>
        <Card
          title="You're Invited!"
          description="Join us for this special celebration. View details and RSVP."
          imageUrl="https://i.pinimg.com/736x/c5/72/55/c5725541547a01c4cbd3aad5e17003ed.jpg"
          icon={<Gift size={24} color={colors.primary} />}
          onPress={() => router.push("/invitation")}
        />
      </View>
      
      <View style={styles.footerSection}>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          Thank you for being part of this special celebration
        </Text>
        <Button 
          title="Explore Gallery" 
          onPress={() => router.push("/gallery")}
          style={styles.footerButton}
        />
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
    paddingBottom: 8,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
  },
  subtitle: {
    fontSize: 18,
    fontWeight: "600",
    marginTop: 4,
  },
  categoriesSection: {
    marginTop: 24,
  },
  categoriesContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  letterSection: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  letterCard: {
    marginBottom: 0,
  },
  testimonialSection: {
    marginTop: 24,
  },
  testimonialContainer: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  journeySection: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  journeyItem: {
    marginBottom: 16,
    padding: 16,
    borderWidth: 1,
    borderRadius: 12,
  },
  journeyTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 8,
  },
  journeyContent: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
  invitationSection: {
    marginTop: 24,
    paddingHorizontal: 16,
  },
  footerSection: {
    marginTop: 24,
    marginBottom: 40,
    paddingHorizontal: 16,
    alignItems: "center",
  },
  footerText: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    marginBottom: 16,
  },
  footerButton: {
    width: "80%",
  },
});