import React from "react";
import { View, Text, TouchableOpacity, StyleSheet, ImageBackground } from "react-native";

export default function ModeSelect({ onSelect }) {
  return (
    <ImageBackground
      source={require("../../assets/backg.jpg")} // ✅ apni bg image ka path daalna
      style={styles.bg}
      resizeMode="cover"
    >
      <View style={styles.overlay}>
        <Text style={styles.title} numberOfLines={1} adjustsFontSizeToFit>
          ✨ Welcome to Magic E ✨
        </Text>
        <Text style={styles.subtitle}>Silent 'e' changes the sound!</Text>

        <TouchableOpacity style={styles.button} onPress={() => onSelect("learn")}>
          <Text style={styles.btnText}>📖 Learn Magic E</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.button} onPress={() => onSelect("game")}>
          <Text style={styles.btnText}>Magic E Activity</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: {
    flex: 1,
    width: "100%",
    height: "100%",
    justifyContent: "center",
    alignItems: "center",
  },
  overlay: {
    flex: 1,
    width: "100%",
    height: "100%",
    backgroundColor: "rgba(255, 255, 255, 0.85)", // halka white overlay taki text clear dikhe
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  title: { fontSize: 30, fontWeight: "bold", marginBottom: 10 },
  subtitle: { fontSize: 18, marginBottom: 40, color: "#333" },
  button: {
    padding: 20,
    backgroundColor: "#4caf50",
    borderRadius: 12,
    marginVertical: 10,
    width: "70%",
    alignItems: "center",
  },
  btnText: { fontSize: 20, color: "#fff" },
});
