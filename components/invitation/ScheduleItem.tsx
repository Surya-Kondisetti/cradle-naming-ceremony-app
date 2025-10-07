import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { useTheme } from "@/context/theme-context";
import { Clock } from "lucide-react-native";

interface ScheduleItemProps {
  time: string;
  event: string;
  description: string;
}

export default function ScheduleItem({ time, event, description }: ScheduleItemProps) {
  const { colors } = useTheme();
  
  return (
    <View style={[styles.container, { borderColor: colors.border }]}>
      <View style={[styles.timeContainer, { backgroundColor: colors.primary + "20" }]}>
        <Clock size={16} color={colors.primary} />
        <Text style={[styles.time, { color: colors.primary }]}>{time}</Text>
      </View>
      
      <View style={styles.content}>
        <Text style={[styles.event, { color: colors.text }]}>{event}</Text>
        <Text style={[styles.description, { color: colors.textSecondary }]}>
          {description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingVertical: 12,
    borderBottomWidth: 1,
  },
  timeContainer: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 12,
    height: 30,
  },
  time: {
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 4,
  },
  content: {
    flex: 1,
  },
  event: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 4,
  },
  description: {
    fontSize: 14,
    fontWeight: "400",
    lineHeight: 20,
  },
});