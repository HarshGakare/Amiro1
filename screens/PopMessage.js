import React, { useEffect, useRef, useState } from "react";
import { Animated, Text, StyleSheet, Dimensions } from "react-native";

const messages = [
  "Bas ek swipe… aur shayad mil jaaye tera ‘Good Morning’ wala text 💌✨",
  "Pyaar kahin bhi mil sakta hai… par yahan chances zyada hain 😉❤️",
  "Shayad aaj teri love story ka pehla chapter likha jaaye 📖✨",
  "Dil ka GPS yahin kaam karega 😍➡️💕",
  "Who knows? Agla match hi tera perfect match ho 💫",
  "Pizza lovers, dog lovers, aur thoda filmy log — sab yahin milte hain 🍕🐶🎬",
  "Kya pata… agla match tujhe ‘forever wala’ mil jaaye 💞",
];
import { useFonts } from 'expo-font';
const { width } = Dimensions.get("window");

export default function PopMessage() {

    const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const [index, setIndex] = useState(0);
  const opacity = useRef(new Animated.Value(0)).current;

  const showMessage = () => {
    // Fade in
    Animated.timing(opacity, {
      toValue: 1,
      duration: 400,
      useNativeDriver: true,
    }).start();

    // Stay for 2s then fade out
    setTimeout(() => {
      Animated.timing(opacity, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start();
    }, 6000); // visible for 2 seconds
  };

  useEffect(() => {
    showMessage(); // show first message

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
      showMessage();
    }, 30000); // every 10 seconds show next

    return () => clearInterval(interval);
  }, []);

  return (
    <Animated.View style={[styles.container, { opacity }]}>
      <Text style={styles.text}>{messages[index]}</Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    top: 80,
    alignSelf: "center",
    backgroundColor: "#fff",
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 20,
    elevation: 5,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    maxWidth: width - 40,
    zIndex:10
  },
  text: {
    color: "#e91e63",
    fontSize: 18,
    textAlign: "center",
    fontFamily: 'Aeonik-Regular',
  },
});
