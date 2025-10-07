
import GuestInfoCard from "@/components/invitation/GuestInfoCard";
import RsvpForm from "@/components/invitation/RsvpForm";
import ScheduleItem from "@/components/invitation/ScheduleItem";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { ceremonyDetails, ceremonyJourney, ceremonySchedule, games, guestInformation } from "@/constants/invitationData";
import { useTheme } from "@/context/theme-context";
import { Game, GuestInfo as GuestInfoType, JourneyItem as JourneyItemType, ScheduleItem as ScheduleItemType } from "@/types/types";
import { useRouter } from "expo-router";
import { Calendar, ChevronRight, Clock, Home, Mail, MapPin, Phone, Users } from "lucide-react-native";
import React, { memo, useCallback, useState } from "react";
import { FlatList, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";


const MemoizedScheduleItem = memo(ScheduleItem);
const MemoizedGuestInfoCard = memo(GuestInfoCard);

const getItemLayout = (data: any, index: number) => ({
  length: 100, // Adjust this value based on the height of your items
  offset: 100 * index,
  index,
});

export default function InvitationScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [showAllGames, setShowAllGames] = useState(false);
  const [showRsvpForm, setShowRsvpForm] = useState(false);

  const openMap = useCallback(() => {
    router.push("/invitation/map");
  }, [router]);

  const callContact = useCallback(() => {
    Linking.openURL(`tel:${ceremonyDetails.contact}`);
  }, []);

  const sendEmail = useCallback(() => {
    Linking.openURL("mailto:rsvp@chinnaceremony.com");
  }, []);

  const toggleRsvpForm = useCallback(() => {
    setShowRsvpForm(prevState => !prevState);
  }, []);

  const displayedGames = showAllGames ? games : games.slice(0, 3);

  const renderGameItem = useCallback(({ item }: { item: Game }) => {
    // Assert the dynamic route as a valid string literal
    const route = `/invitation/games/${item.id}` as const;

    return (
  
    <></>);
  }, [router]);

  const renderScheduleItem = useCallback(({ item }: { item: ScheduleItemType }) => (
    <MemoizedScheduleItem
      time={item.time}
      event={item.event}
      description={item.description}
    />
  ), []);

  const renderGuestInfoItem = useCallback(({ item }: { item: GuestInfoType }) => (
    <MemoizedGuestInfoCard
      title={item.title}
      description={item.description}
      icon={item.icon}
    />
  ), []);

  const renderJourneyItem = useCallback(({ item }: { item: JourneyItemType }) => (
    <View
      style={[
        styles.journeyItem,
        { backgroundColor: colors.card, borderColor: colors.border }
      ]}
    >
      <Text style={[styles.journeyTitle, { color: colors.text }]}>
        {item.title}
      </Text>
      <Text style={[styles.journeyDescription, { color: colors.textSecondary }]}>
        {item.description}
      </Text>
    </View>
  ), [colors]);

  const keyExtractor = useCallback((item: Game | ScheduleItemType | GuestInfoType | JourneyItemType) => {
    if ('id' in item) {
      return item.id;
    }
    if ('title' in item) {
      return item.title;
    }
    if ('time' in item) {
      return item.time;
    }
    return '';
  }, []);

  return (
    <ScrollView
      style={[styles.container, { backgroundColor: colors.background }]}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>
          You're Invited!
        </Text>
        <Text style={[styles.subtitle, { color: colors.textSecondary }]}>
          Join us for Chinna's Cradle & Naming Ceremony
        </Text>
      </View>

      <View style={styles.detailsCard}>
        <Card
          title={ceremonyDetails.title}
          description="We request the pleasure of your company"
          style={{ marginHorizontal: 16 }}
        />
      </View>

      <View style={styles.detailsSection}>
        <View style={[styles.detailItem, { borderColor: colors.border }]}>
          <Calendar size={20} color={colors.primary} />
          <View style={styles.detailContent}>
            <Text style={[styles.detailLabel, { color: colors.text }]}>Date</Text>
            <Text style={[styles.detailValue, { color: colors.textSecondary }]}>
              {ceremonyDetails.date}
            </Text>
          </View>
        </View>

        <View style={[styles.detailItem, { borderColor: colors.border }]}>
          <Clock size={20} color={colors.primary} />
          <View style={styles.detailContent}>
            <Text style={[styles.detailLabel, { color: colors.text }]}>Time</Text>
            <Text style={[styles.detailValue, { color: colors.textSecondary }]}>
              {ceremonyDetails.time}
            </Text>
          </View>
        </View>

        <View style={[styles.detailItem, { borderColor: colors.border }]}>
          <Home size={20} color={colors.primary} />
          <View style={styles.detailContent}>
            <Text style={[styles.detailLabel, { color: colors.text }]}>Venue</Text>
            <Text style={[styles.detailValue, { color: colors.textSecondary }]}>
              {ceremonyDetails.venue}
            </Text>
          </View>
        </View>

        <View style={[styles.detailItem, { borderColor: colors.border }]}>
          <MapPin size={20} color={colors.primary} />
          <View style={styles.detailContent}>
            <Text style={[styles.detailLabel, { color: colors.text }]}>Address</Text>
            <Text style={[styles.detailValue, { color: colors.textSecondary }]}>
              {ceremonyDetails.address}
            </Text>
          </View>
        </View>

        <View style={[styles.detailItem, { borderColor: colors.border }]}>
          <Users size={20} color={colors.primary} />
          <View style={styles.detailContent}>
            <Text style={[styles.detailLabel, { color: colors.text }]}>Dress Code</Text>
            <Text style={[styles.detailValue, { color: colors.textSecondary }]}>
              {ceremonyDetails.dress}
            </Text>
          </View>
        </View>
      </View>

      <View style={styles.actionButtonsContainer}>
        <Button
          title="View Location"
          onPress={openMap}
          icon={<MapPin size={16} color="#FFFFFF" />}
          style={styles.actionButton}
        />

        <Button
          title="Contact"
          onPress={callContact}
          variant="outline"
          icon={<Phone size={16} color={colors.primary} />}
          style={styles.actionButton}
        />

        <Button
          title="RSVP"
          onPress={toggleRsvpForm}
          variant="secondary"
          icon={<Mail size={16} color="#FFFFFF" />}
          style={styles.actionButton}
        />
      </View>

      {showRsvpForm && (
        <RsvpForm onClose={toggleRsvpForm} />
      )}

      <View style={styles.scheduleSection}>
        <SectionHeader title="Ceremony Schedule" />
        <FlatList
          data={ceremonySchedule}
          renderItem={renderScheduleItem}
          keyExtractor={keyExtractor}
          getItemLayout={getItemLayout}
        />
      </View>

      <View style={styles.gamesSection}>
        <SectionHeader title="Fun & Games" />
        <FlatList
          data={displayedGames}
          renderItem={renderGameItem}
          keyExtractor={keyExtractor}
          getItemLayout={getItemLayout}
        />

        {!showAllGames && games.length > 3 && (
          <TouchableOpacity
            style={[styles.showMoreButton, { borderColor: colors.border }]}
            onPress={() => setShowAllGames(true)}
            accessible
            accessibilityLabel="Show More Games"
          >
            <Text style={[styles.showMoreText, { color: colors.primary }]}>
              Show More Games
            </Text>
            <ChevronRight size={16} color={colors.primary} />
          </TouchableOpacity>
        )}
      </View>

      <View style={styles.guestInfoSection}>
        <SectionHeader title="Guest Information" />
        <FlatList
          data={guestInformation}
          renderItem={renderGuestInfoItem}
          keyExtractor={keyExtractor}
          getItemLayout={getItemLayout}
        />
      </View>

      <View style={styles.journeySection}>
        <SectionHeader title="Ceremony Journey" />
        <FlatList
          data={ceremonyJourney}
          renderItem={renderJourneyItem}
          keyExtractor={keyExtractor}
          getItemLayout={getItemLayout}
        />
      </View>

      <View style={styles.footer}>
        <Text style={[styles.footerText, { color: colors.textSecondary }]}>
          {ceremonyDetails.additionalInfo}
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
    paddingHorizontal: 16,
    paddingTop: 16,
    paddingBottom: 16,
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
  detailsCard: {
    marginBottom: 24,
  },
  detailsSection: {
    paddingHorizontal: 16,
    marginBottom: 24,
  },
  detailItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  detailContent: {
    marginLeft: 12,
  },
  detailLabel: {
    fontSize: 14,
    fontWeight: "600",
    marginBottom: 2,
  },
  detailValue: {
    fontSize: 14,
    fontWeight: "400",
  },
  actionButtonsContainer: {
    paddingHorizontal: 16,
    marginBottom: 32,
    flexDirection: "column",
    gap: 12,
  },
  actionButton: {
    width: "100%",
  },
  scheduleSection: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  gamesSection: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  showMoreButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 12,
    borderWidth: 1,
    borderRadius: 12,
    marginTop: 8,
  },
  showMoreText: {
    fontSize: 16,
    fontWeight: "500",
    marginRight: 4,
  },
  guestInfoSection: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  journeySection: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  journeyItem: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
  },
  journeyTitle: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
  },
  journeyDescription: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
  footer: {
    marginTop: 8,
    marginBottom: 40,
    paddingHorizontal: 16,
  },
  footerText: {
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    lineHeight: 20,
  },
});