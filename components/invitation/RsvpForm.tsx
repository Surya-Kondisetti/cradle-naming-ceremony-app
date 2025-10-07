import React, { useState } from "react";
import { StyleSheet, View, Text, TextInput, TouchableOpacity, Alert } from "react-native";
import { useTheme } from "@/context/theme-context";
import Button from "@/components/ui/Button";
import { X, Users, Calendar, MessageSquare } from "lucide-react-native";

interface RsvpFormProps {
  onClose: () => void;
}

export default function RsvpForm({ onClose }: RsvpFormProps) {
  const { colors } = useTheme();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [guests, setGuests] = useState("");
  const [message, setMessage] = useState("");
  const [attending, setAttending] = useState<boolean | null>(null);
  
  const handleSubmit = () => {
    if (!name || !email || attending === null) {
      Alert.alert("Missing Information", "Please fill in all required fields.");
      return;
    }
    
    // In a real app, this would send the RSVP data to a server
    Alert.alert(
      "RSVP Submitted",
      `Thank you for your response! We ${attending ? "look forward to seeing you" : "will miss you"} at the ceremony.`,
      [
        {
          text: "OK",
          onPress: onClose
        }
      ]
    );
  };
  
  return (
    <View style={[styles.container, { backgroundColor: colors.card, borderColor: colors.border }]}>
      <View style={styles.header}>
        <Text style={[styles.title, { color: colors.text }]}>RSVP</Text>
        <TouchableOpacity onPress={onClose} style={styles.closeButton}>
          <X size={20} color={colors.textSecondary} />
        </TouchableOpacity>
      </View>
      
      <View style={styles.form}>
        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Will you attend?*</Text>
          <View style={styles.attendingButtons}>
            <TouchableOpacity
              style={[
                styles.attendingButton,
                attending === true && { backgroundColor: colors.primary },
                { borderColor: colors.border }
              ]}
              onPress={() => setAttending(true)}
            >
              <Text
                style={[
                  styles.attendingButtonText,
                  { color: attending === true ? "#FFFFFF" : colors.text }
                ]}
              >
                Yes, I'll be there
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity
              style={[
                styles.attendingButton,
                attending === false && { backgroundColor: colors.primary },
                { borderColor: colors.border }
              ]}
              onPress={() => setAttending(false)}
            >
              <Text
                style={[
                  styles.attendingButtonText,
                  { color: attending === false ? "#FFFFFF" : colors.text }
                ]}
              >
                Sorry, can't make it
              </Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Your Name*</Text>
          <TextInput
            style={[styles.input, { borderColor: colors.border, color: colors.text }]}
            placeholder="Enter your full name"
            placeholderTextColor={colors.textSecondary}
            value={name}
            onChangeText={setName}
          />
        </View>
        
        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Email Address*</Text>
          <TextInput
            style={[styles.input, { borderColor: colors.border, color: colors.text }]}
            placeholder="Enter your email"
            placeholderTextColor={colors.textSecondary}
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
          />
        </View>
        
        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Number of Guests</Text>
          <View style={styles.inputWithIcon}>
            <Users size={20} color={colors.textSecondary} style={styles.inputIcon} />
            <TextInput
              style={[styles.inputWithIconField, { color: colors.text }]}
              placeholder="How many guests will attend?"
              placeholderTextColor={colors.textSecondary}
              value={guests}
              onChangeText={setGuests}
              keyboardType="number-pad"
            />
          </View>
        </View>
        
        <View style={styles.formGroup}>
          <Text style={[styles.label, { color: colors.text }]}>Message (Optional)</Text>
          <View style={styles.inputWithIcon}>
            <MessageSquare size={20} color={colors.textSecondary} style={styles.inputIcon} />
            <TextInput
              style={[styles.inputWithIconField, { color: colors.text }]}
              placeholder="Any special requests or messages?"
              placeholderTextColor={colors.textSecondary}
              value={message}
              onChangeText={setMessage}
              multiline
              numberOfLines={3}
            />
          </View>
        </View>
        
        <Button
          title="Submit RSVP"
          onPress={handleSubmit}
          style={styles.submitButton}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginHorizontal: 16,
    marginBottom: 24,
    borderRadius: 16,
    borderWidth: 1,
    overflow: "hidden",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
  },
  closeButton: {
    padding: 4,
  },
  form: {
    padding: 16,
  },
  formGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 16,
  },
  inputWithIcon: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#E5E7EB",
    borderRadius: 8,
    paddingHorizontal: 12,
  },
  inputIcon: {
    marginRight: 8,
  },
  inputWithIconField: {
    flex: 1,
    paddingVertical: 10,
    fontSize: 16,
  },
  attendingButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  attendingButton: {
    flex: 1,
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
    marginHorizontal: 4,
  },
  attendingButtonText: {
    fontSize: 14,
    fontWeight: "500",
  },
  submitButton: {
    marginTop: 8,
  },
});