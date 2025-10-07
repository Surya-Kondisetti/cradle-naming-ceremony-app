import React from "react";
import { StyleSheet, View, Text, Dimensions, Linking, Platform } from "react-native";
import { useTheme } from "@/context/theme-context";
import Button from "@/components/ui/Button";
import { ceremonyDetails } from "@/constants/invitationData";
import { MapPin, Navigation } from "lucide-react-native";

const { width } = Dimensions.get("window");

export default function MapScreen() {
  const { colors } = useTheme();
  
  const openMapsApp = () => {
    const { latitude, longitude } = ceremonyDetails.location;
    const label = encodeURIComponent(ceremonyDetails.venue);
    
    let url;
    if (Platform.OS === "ios") {
      url = `maps:0,0?q=${label}@${latitude},${longitude}`;
    } else {
      url = `geo:0,0?q=${latitude},${longitude}(${label})`;
    }
    
    Linking.openURL(url).catch((err) => 
      console.error("An error occurred", err)
    );
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View style={styles.mapContainer}>
        {/* This would be a real map in a production app */}
        <View style={[styles.mapPlaceholder, { backgroundColor: colors.card }]}>
          <MapPin size={48} color={colors.primary} />
          <Text style={[styles.mapText, { color: colors.textSecondary }]}>
            Map View
          </Text>
          <Text style={[styles.coordinates, { color: colors.text }]}>
            {ceremonyDetails.location.latitude.toFixed(4)}, {ceremonyDetails.location.longitude.toFixed(4)}
          </Text>
        </View>
      </View>
      
      <View style={styles.detailsContainer}>
        <Text style={[styles.venueName, { color: colors.text }]}>
          {ceremonyDetails.venue}
        </Text>
        
        <Text style={[styles.address, { color: colors.textSecondary }]}>
          {ceremonyDetails.address}
        </Text>
        
        <View style={styles.buttonContainer}>
          <Button
            title="Get Directions"
            onPress={openMapsApp}
            icon={<Navigation size={16} color="#FFFFFF" />}
            style={styles.button}
          />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  mapContainer: {
    width: "100%",
    height: 300,
  },
  mapPlaceholder: {
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  mapText: {
    fontSize: 16,
    fontFamily: "Montserrat-Medium",
    marginTop: 8,
  },
  coordinates: {
    fontSize: 14,
    fontFamily: "Montserrat-Regular",
    marginTop: 8,
  },
  detailsContainer: {
    padding: 16,
  },
  venueName: {
    fontSize: 20,
    fontFamily: "Montserrat-Bold",
    marginBottom: 8,
  },
  address: {
    fontSize: 16,
    fontFamily: "Montserrat-Regular",
    lineHeight: 24,
    marginBottom: 24,
  },
  buttonContainer: {
    alignItems: "center",
  },
  button: {
    width: width * 0.8,
  },
});