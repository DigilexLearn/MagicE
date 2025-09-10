import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Alert, Image, ImageBackground } from "react-native";
import * as Speech from "expo-speech";
import { magicEWords } from "../data/magicEWords";

// 🔥 Firebase
import { db } from "../../firebaseConfig";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";

// 🖼️ Background image import
import bgImage from "../../assets/backg.jpg"; // 👈 apni image ka exact path rakho

export default function MagicEGame({ onExit }) {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(2);

  const current = magicEWords[index];
  const options = shuffle([current.base, current.magic, current.fake]);

  function shuffle(array) {
    return array.sort(() => Math.random() - 0.5);
  }

  // 🔊 Speak when word changes
  useEffect(() => {
    if (current) {
      Speech.speak("What sound will it be after E?", { language: "en", rate: 0.9 });
      setTimeout(() => {
        Speech.speak(current.base + " ... with E?", { language: "en", rate: 0.9 });
      }, 1200);
    }
  }, [index]);

  const handleChoice = (word) => {
    let newScore = score;
    let newLives = lives;

    if (word === current.magic) {
      newScore = score + 1;
      setScore(newScore);
      Speech.speak("Excellent! " + word, { language: "en", rate: 0.9 });
      nextWord(newScore, lives);
    } else {
      newLives = lives - 1;
      setLives(newLives);
      Speech.speak("Try again", { language: "en", rate: 0.9 });

      if (newLives <= 0) {
        saveResult(score, 0);
        Alert.alert("💔 Game Over", `Your final score: ${score}/${magicEWords.length}`, [
          { text: "Restart", onPress: restartGame },
          { text: "Exit", onPress: onExit },
        ]);
      } else {
        Alert.alert("❌ Wrong", `Lives left: ${newLives}`);
      }
    }
  };

  const nextWord = (newScore, newLives) => {
    if (index < magicEWords.length - 1) {
      setIndex(index + 1);
    } else {
      saveResult(newScore, newLives);
      Alert.alert("🎉 Level Complete", `Your score: ${newScore}/${magicEWords.length}`, [
        { text: "OK", onPress: onExit },
      ]);
    }
  };

  const restartGame = () => {
    setIndex(0);
    setScore(0);
    setLives(2);
  };

  // ✅ Save score to Firebase
  const saveResult = async (finalScore, finalLives) => {
    try {
      await addDoc(collection(db, "magicE_results"), {
        score: finalScore,
        lives: finalLives,
        totalWords: magicEWords.length,
        createdAt: serverTimestamp(),
      });
      console.log("✅ Result saved to Firebase");
    } catch (error) {
      console.error("❌ Error saving result: ", error);
    }
  };

  return (
    <ImageBackground source={bgImage} style={styles.bg}>
      <View style={styles.overlay}>
        <Text style={styles.title}>Magic E Activity</Text>
        <Text style={styles.subtitle}>Pick the word with Magic E</Text>

        {/* 🖼️ Show image if available */}
        {current.image && (
          <Image source={current.image} style={styles.image} resizeMode="contain" />
        )}

        <Text style={styles.word}>{current.base} ➡ ?</Text>

        {options.map((opt, i) => (
          <TouchableOpacity key={i} style={styles.option} onPress={() => handleChoice(opt)}>
            <Text style={styles.optionText}>{opt}</Text>
          </TouchableOpacity>
        ))}

        <Text style={styles.score}>⭐ Score: {score}</Text>
        <Text style={styles.lives}>❤️ left: {lives}</Text>

        <TouchableOpacity style={styles.exitBtn} onPress={onExit}>
          <Text style={styles.exitText}>Exit</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, resizeMode: "cover" }, // ✅ background image
  overlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.4)", // dark transparent overlay for readability
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: { fontSize: 28, fontWeight: "bold", marginBottom: 10, color: "#fff" },
  subtitle: { fontSize: 18, marginBottom: 20, color: "#ffeb3b" },
  image: { width: 150, height: 150, marginBottom: 20 },
  word: { fontSize: 40, fontWeight: "bold", marginBottom: 20, color: "#fff" },
  option: {
    padding: 15,
    backgroundColor: "rgba(255,255,255,0.9)",
    marginVertical: 8,
    borderRadius: 10,
    width: "80%",
    alignItems: "center",
  },
  optionText: { fontSize: 24, color: "#333" },
  score: { fontSize: 20, marginTop: 20, fontWeight: "bold", color: "#fff" },
  lives: { fontSize: 18, marginTop: 10, color: "red", fontWeight: "bold" },
  exitBtn: { marginTop: 30, padding: 15, backgroundColor: "#879e35ff", borderRadius: 10 },
  exitText: { color: "#fff", fontSize: 18 },
});
