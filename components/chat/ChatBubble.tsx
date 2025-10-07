import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { useTheme } from "@/context/theme-context";

interface ChatBubbleProps {
  message: string;
  isUser: boolean;
}

export default function ChatBubble({ message, isUser }: ChatBubbleProps) {
  const { colors } = useTheme();
  
  return (
    <View
      style={[
        styles.container,
        isUser ? styles.userContainer : styles.botContainer,
        {
          backgroundColor: isUser ? colors.primary : colors.card,
        },
      ]}
    >
      <Text
        style={[
          styles.message,
          {
            color: isUser ? "#FFFFFF" : colors.text,
          },
        ]}
      >
        {message}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    maxWidth: "80%",
    borderRadius: 16,
    padding: 12,
    marginBottom: 8,
  },
  userContainer: {
    alignSelf: "flex-end",
    borderBottomRightRadius: 4,
  },
  botContainer: {
    alignSelf: "flex-start",
    borderBottomLeftRadius: 4,
  },
  message: {
    fontSize: 16,
    fontFamily: "Montserrat-Regular",
    lineHeight: 22,
  },
});