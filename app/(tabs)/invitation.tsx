import GuestInfoCard from "@/components/invitation/GuestInfoCard";
import RsvpForm from "@/components/invitation/RsvpForm";
import ScheduleItem from "@/components/invitation/ScheduleItem";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import SectionHeader from "@/components/ui/SectionHeader";
import { ceremonyDetails, ceremonyJourney, ceremonySchedule, guestInformation } from "@/constants/invitationData";
import { useTheme } from "@/context/theme-context";
import { useRouter } from "expo-router";
import { Calendar, Clock, Home, Mail, MapPin, Phone, Users } from "lucide-react-native";
import React, { useEffect, useState } from "react";
import { Animated, Linking, ScrollView, StyleSheet, Text, TouchableOpacity, View } from "react-native";

const choices = ["Rock", "Paper", "Scissors"];
const icons = {
  Rock: "✊",
  Paper: "✋",
  Scissors: "✌️",
};

export default function InvitationScreen() {
  const router = useRouter();
  const { colors } = useTheme();
  const [showRsvpForm, setShowRsvpForm] = useState(false);
  const [playerChoice, setPlayerChoice] = useState<string | null>(null);
  const [computerChoice, setComputerChoice] = useState<string | null>(null);
  const [result, setResult] = useState<string | null>(null);
  const [animValue] = useState(new Animated.Value(1));
  // Tic-Tac-Toe state
  const [board, setBoard] = useState(Array(9).fill(null));
  const [isXNext, setIsXNext] = useState(true);
  const [tttResult, setTttResult] = useState<string | null>(null);
  // Memory Match state
  const emojiPairs = ["😊", "😊", "😂", "😂", "😍", "😍", "😎", "😎", "🥳", "🥳", "🤗", "🤗", "😺", "😺", "🐶", "🐶", "🌟", "🌟", "🍎", "🍎", "🍉", "🍉", "🍒", "🍒"];
  const [cards, setCards] = useState(
    emojiPairs
      .sort(() => Math.random() - 0.5)
      .map((value, index) => ({ id: index, value, flipped: false, matched: false }))
  );
  const [selectedCards, setSelectedCards] = useState<number[]>([]);

  const openMap = () => {
    router.push("/invitation/map");
  };

  const callContact = () => {
    Linking.openURL(`tel:${ceremonyDetails.contact}`);
  };

  const sendEmail = () => {
    Linking.openURL("mailto:rsvp@chinnaceremony.com");
  };

  const toggleRsvpForm = () => {
    setShowRsvpForm(!showRsvpForm);
  };

  const playGame = (choice: string) => {
    const randomIndex = Math.floor(Math.random() * choices.length);
    const compChoice = choices[randomIndex];
    setPlayerChoice(choice);
    setComputerChoice(compChoice);

    let gameResult = "";
    if (choice === compChoice) {
      gameResult = "It's a tie!";
    } else if (
      (choice === "Rock" && compChoice === "Scissors") ||
      (choice === "Paper" && compChoice === "Rock") ||
      (choice === "Scissors" && compChoice === "Paper")
    ) {
      gameResult = "You win!";
    } else {
      gameResult = "Computer wins!";
    }
    setResult(gameResult);

    Animated.sequence([
      Animated.timing(animValue, {
        toValue: 1.2,
        duration: 200,
        useNativeDriver: true,
      }),
      Animated.timing(animValue, {
        toValue: 1,
        duration: 200,
        useNativeDriver: true,
      }),
    ]).start();
  };

  // Tic-Tac-Toe logic
  const handleTicTacToeMove = (index: number) => {
    if (board[index] || tttResult) return;
    const newBoard = [...board];
    newBoard[index] = isXNext ? "X" : "O";
    setBoard(newBoard);
    setIsXNext(!isXNext);

    const winner = calculateWinner(newBoard);
    if (winner) {
      setTttResult(winner === "X" ? "X wins!" : "O wins!");
    } else if (newBoard.every(cell => cell)) {
      setTttResult("It's a tie!");
    }
  };

  const calculateWinner = (board: string[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
      [0, 4, 8], [2, 4, 6], // Diagonals
    ];
    for (let line of lines) {
      const [a, b, c] = line;
      if (board[a] && board[a] === board[b] && board[a] === board[c]) {
        return board[a];
      }
    }
    return null;
  };

  const resetTicTacToe = () => {
    setBoard(Array(9).fill(null));
    setIsXNext(true);
    setTttResult(null);
  };

  // Memory Match logic
  const handleCardPress = (index: number) => {
    if (selectedCards.length === 2 || cards[index].flipped || cards[index].matched) return;
    const newCards = [...cards];
    newCards[index].flipped = true;
    setCards(newCards);
    setSelectedCards([...selectedCards, index]);

    if (selectedCards.length === 1) {
      const firstIndex = selectedCards[0];
      if (cards[firstIndex].value === cards[index].value) {
        newCards[firstIndex].matched = true;
        newCards[index].matched = true;
        setCards(newCards);
        setSelectedCards([]);
      } else {
        setTimeout(() => {
          newCards[firstIndex].flipped = false;
          newCards[index].flipped = false;
          setCards(newCards);
          setSelectedCards([]);
        }, 1000);
      }
    }
  };

  const resetMemoryMatch = () => {
    setCards(
      emojiPairs
        .sort(() => Math.random() - 0.5)
        .map((value, index) => ({ id: index, value, flipped: false, matched: false }))
    );
    setSelectedCards([]);
  };

  useEffect(() => {
    if (playerChoice || computerChoice) {
      const timer = setTimeout(() => {
        setPlayerChoice(null);
        setComputerChoice(null);
        setResult(null);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [playerChoice, computerChoice]);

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
        {ceremonySchedule.map((item, index) => (
          <ScheduleItem
            key={index}
            time={item.time}
            event={item.event}
            description={item.description}
          />
        ))}
      </View>

      <View style={styles.gameSection}>
        <SectionHeader title="Rock Paper Scissors" />
        <View style={[styles.gameContainer, { backgroundColor: colors.card }]}>
          <View style={styles.choicesContainer}>
            {choices.map((choice) => (
              <TouchableOpacity
                key={choice}
                style={[styles.choiceButton, { borderColor: colors.border }]}
                onPress={() => playGame(choice)}
                disabled={!!playerChoice}
              >
                <Text style={[styles.choiceText, { color: colors.text }]}>
                  {icons[choice as keyof typeof icons]}
                </Text>
                <Text style={[styles.choiceLabel, { color: colors.textSecondary }]}>
                  {choice}
                </Text>
              </TouchableOpacity>
            ))}
          </View>

          {playerChoice && computerChoice && (
            <Animated.View
              style={[
                styles.resultContainer,
                { transform: [{ scale: animValue }] },
              ]}
            >
              <Text style={[styles.resultText, { color: colors.text }]}>
                You chose: {icons[playerChoice as keyof typeof icons]} {playerChoice}
              </Text>
              <Text style={[styles.resultText, { color: colors.text }]}>
                Computer chose: {icons[computerChoice as keyof typeof icons]} {computerChoice}
              </Text>
              <Text style={[styles.resultText, { color: colors.primary }]}>
                {result}
              </Text>
            </Animated.View>
          )}
        </View>

        <SectionHeader title="Tic-Tac-Toe" />
        <View style={[styles.gameContainer, { backgroundColor: colors.card }]}>
          <View style={styles.ticTacToeBoard}>
            {board.map((cell, index) => (
              <TouchableOpacity
                key={index}
                style={[styles.ticTacToeCell, { borderColor: colors.border }]}
                onPress={() => handleTicTacToeMove(index)}
                disabled={!!cell || !!tttResult}
              >
                <Text style={[styles.ticTacToeText, { color: colors.text }]}>
                  {cell}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {tttResult && (
            <View style={styles.resultContainer}>
              <Text style={[styles.resultText, { color: colors.primary }]}>
                {tttResult}
              </Text>
              <Button
                title="Play Again"
                onPress={resetTicTacToe}
                style={styles.resetButton}
              />
            </View>
          )}
        </View>

        <SectionHeader title="Memory Match" />
        <View style={[styles.gameContainer, { backgroundColor: colors.card }]}>
          <View style={styles.memoryGrid}>
            {cards.map((card, index) => (
              <TouchableOpacity
                key={card.id}
                style={[
                  styles.memoryCard,
                  { borderColor: colors.border, backgroundColor: card.flipped || card.matched ? colors.background : colors.border },
                ]}
                onPress={() => handleCardPress(index)}
                disabled={card.flipped || card.matched}
              >
                <Text style={[styles.memoryCardText, { color: colors.text }]}>
                  {card.flipped || card.matched ? card.value : "❓"}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {cards.every(card => card.matched) && (
            <View style={styles.resultContainer}>
              <Text style={[styles.resultText, { color: colors.primary }]}>
                Congratulations! You won!
              </Text>
              <Button
                title="Play Again"
                onPress={resetMemoryMatch}
                style={styles.resetButton}
              />
            </View>
          )}
        </View>
      </View>

      <View style={styles.guestInfoSection}>
        <SectionHeader title="Guest Information" />
        {guestInformation.map((info, index) => (
          <GuestInfoCard
            key={index}
            title={info.title}
            description={info.description}
            icon={info.icon}
          />
        ))}
      </View>

      <View style={styles.journeySection}>
        <SectionHeader title="Ceremony Journey" />
        {ceremonyJourney.map((item, index) => (
          <View
            key={index}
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
        ))}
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
  gameSection: {
    marginBottom: 24,
    paddingHorizontal: 16,
  },
  gameContainer: {
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
  },
  choicesContainer: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginBottom: 16,
  },
  choiceButton: {
    alignItems: "center",
    padding: 12,
    borderWidth: 1,
    borderRadius: 8,
  },
  choiceText: {
    fontSize: 32,
    marginBottom: 8,
  },
  choiceLabel: {
    fontSize: 14,
    fontWeight: "500",
  },
  resultContainer: {
    alignItems: "center",
    marginTop: 16,
  },
  resultText: {
    fontSize: 16,
    fontWeight: "600",
    marginVertical: 4,
  },
  ticTacToeBoard: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: 300,
    alignSelf: "center",
  },
  ticTacToeCell: {
    width: 90,
    height: 90,
    borderWidth: 1,
    justifyContent: "center",
    alignItems: "center",
    margin: 5,
  },
  ticTacToeText: {
    fontSize: 40,
    fontWeight: "bold",
  },
  memoryGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    width: 300,
    alignSelf: "center",
  },
  memoryCard: {
    width: 60,
    height: 60,
    margin: 5,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
    borderRadius: 8,
  },
  memoryCardText: {
    fontSize: 24,
    fontWeight: "bold",
  },
  resetButton: {
    marginTop: 12,
    width: 150,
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