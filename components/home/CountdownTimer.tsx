import React from "react";
import { StyleSheet, View, Text } from "react-native";
import { useTheme } from "@/context/theme-context";

interface CountdownTimerProps {
  timeRemaining: {
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
  };
}

export default function CountdownTimer({ timeRemaining }: CountdownTimerProps) {
  const { colors } = useTheme();
  
  const { days, hours, minutes, seconds } = timeRemaining;
  
  const isPast = days <= 0 && hours <= 0 && minutes <= 0 && seconds <= 0;
  
  return (
    <View style={styles.container}>
      <Text style={[styles.title, { color: colors.text }]}>
        {isPast ? "Ceremony Day Has Arrived!" : "Countdown to the Big Day"}
      </Text>
      
      {isPast ? (
        <Text style={[styles.celebrationText, { color: colors.primary }]}>
          Today we celebrate Chinna's special day!
        </Text>
      ) : (
        <View style={styles.timerContainer}>
          <View style={styles.timerItem}>
            <View style={[styles.timerValue, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.timerDigit, { color: colors.primary }]}>{days}</Text>
            </View>
            <Text style={[styles.timerLabel, { color: colors.textSecondary }]}>Days</Text>
          </View>
          
          <View style={styles.timerItem}>
            <View style={[styles.timerValue, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.timerDigit, { color: colors.primary }]}>{hours}</Text>
            </View>
            <Text style={[styles.timerLabel, { color: colors.textSecondary }]}>Hours</Text>
          </View>
          
          <View style={styles.timerItem}>
            <View style={[styles.timerValue, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.timerDigit, { color: colors.primary }]}>{minutes}</Text>
            </View>
            <Text style={[styles.timerLabel, { color: colors.textSecondary }]}>Minutes</Text>
          </View>
          
          <View style={styles.timerItem}>
            <View style={[styles.timerValue, { backgroundColor: colors.card, borderColor: colors.border }]}>
              <Text style={[styles.timerDigit, { color: colors.primary }]}>{seconds}</Text>
            </View>
            <Text style={[styles.timerLabel, { color: colors.textSecondary }]}>Seconds</Text>
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: 16,
    paddingVertical: 20,
    alignItems: "center",
  },
  title: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 16,
    textAlign: "center",
  },
  timerContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  timerItem: {
    alignItems: "center",
  },
  timerValue: {
    width: 60,
    height: 60,
    borderRadius: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    marginBottom: 8,
  },
  timerDigit: {
    fontSize: 24,
    fontWeight: "700",
  },
  timerLabel: {
    fontSize: 12,
    fontWeight: "500",
  },
  celebrationText: {
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
});