import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";
import * as Speech from "expo-speech";
import { magicEWords } from "../data/magicEWords";

export default function MagicELearn({ onNext, onExit }) {
  const [index, setIndex] = useState(0);
  const current = magicEWords[index];

  const speakWord = (word) => {
    Speech.speak(word, { language: "en", rate: 0.9 });
  };

  const handleNext = () => {
    if (index < magicEWords.length - 1) {
      setIndex(index + 1);
    } else {
      onNext(); // Move to game screen
    }
  };

  return (
    <ImageBackground
      source={require("../../assets/backg.jpg")} // ✅ apni image ka path daalna
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title}>✨ Magic E Learning ✨</Text>

        <Text style={styles.word}>{current.base}</Text>
        <TouchableOpacity style={styles.magicEBox} onPress={() => speakWord(current.base)}>
          <Text style={styles.magicEText}>Say: {current.base}</Text>
        </TouchableOpacity>

        <Text style={styles.arrow}>Add Magic E</Text>

        <Text style={[styles.word, { color: "#4caf50" }]}>{current.magic}</Text>
        <TouchableOpacity style={styles.magicEBox} onPress={() => speakWord(current.magic)}>
          <Text style={styles.magicEText}>Now: {current.magic}</Text>
        </TouchableOpacity>

        <View style={styles.btnRow}>
          <TouchableOpacity style={styles.navBtn} onPress={onExit}>
            <Text style={styles.btnText}>Back</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.navBtn} onPress={handleNext}>
            <Text style={styles.btnText}>Next ➡</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
    height: "100%",
  },
  overlay: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.85)", // halka overlay for readability
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: { fontSize: 26, fontWeight: "bold", marginBottom: 30 },
  word: { fontSize: 40, fontWeight: "bold", marginVertical: 10 },
  magicEBox: { padding: 12, backgroundColor: "#e3f2fd", borderRadius: 10, marginVertical: 8 },
  magicEText: { fontSize: 18, color: "#333" },
  arrow: { fontSize: 24, marginVertical: 15 },
  btnRow: { flexDirection: "row", marginTop: 30 },
  navBtn: { padding: 15, backgroundColor: "#4caf50", marginHorizontal: 10, borderRadius: 8 },
  btnText: { color: "#fff", fontSize: 18 },
});
