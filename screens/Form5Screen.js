import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient";
import { useFonts } from 'expo-font';

export default function Form5Screen() {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const navigation = useNavigation();
  const [selected, setSelected] = useState(null);

  const handleNext = () => {
    if (selected) {
      navigation.navigate("Form6"); // ✅ go to next form
    }
  };

  return (
    <View style={styles.container}>
      {/* Top Back Arrow */}
      <View>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 40 }}>
          <Image source={require("../photos/Back_arrow.png")} resizeMode="contain" />
        </TouchableOpacity>

        {/* Question */}
        <Text style={styles.question}>Do you value privacy and openness?</Text>

        {/* Options */}
        <View style={styles.optionsContainer}>
          <TouchableOpacity
            style={[styles.optionBox, selected === "privacy" && styles.selectedOption]}
            onPress={() => setSelected("privacy")}
          >
            <Text
              style={[
                styles.optionText,
                selected === "privacy" && styles.selectedText,
              ]}
            >
              Prefer privacy
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.optionBox, selected === "openness" && styles.selectedOption]}
            onPress={() => setSelected("openness")}
          >
            <Text
              style={[
                styles.optionText,
                selected === "openness" && styles.selectedText,
              ]}
            >
              I like openness
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Next Button */}
      <TouchableOpacity onPress={handleNext} style={styles.btnGradient}>
        <LinearGradient
          colors={["#716FF0", "#8545D9", "#C2479D", "#FB4865"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientContainer}
        >
           <View style ={styles.btnblack}>
      <Text style={styles.btnText}>Next </Text>
  </View>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 32,
    padding: 16,
    justifyContent: "space-between",
  },
  question: {
    fontSize: 33,
    fontFamily: 'Aeonik-Bold',
    fontWeight: 900,
    color: "#000",
    marginBottom: 30,
  },
  optionsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },
  optionBox: {
     backgroundColor: '#fff',
    flex: 1,
    borderWidth: 2,
    borderColor: "#E7E7E7",
    paddingVertical: 20,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    height: 147,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  selectedOption: {
    backgroundColor: "#000",
    borderColor: "#000",
  },
  optionText: {
    fontSize: 20,
    color: "#000",
    fontFamily: 'Aeonik-Regular',
  },
  selectedText: {
    color: "#fff", // ✅ make text white when selected
  },
  btnGradient: {
    borderRadius: 10,
    overflow: "hidden",
    marginTop: 30,
    width: "100%",
  },
    gradientContainer: {
    paddingBottom: 4,
    borderRadius: 70,
    
  },
  btnText: {
    color: '#fff',
    fontSize: 23,
   fontFamily: 'Aeonik-Bold',
   fontWeight: 600,
  },
  btnblack :{
    backgroundColor: "#000",
    width:"100%",
     paddingVertical: 12,
    paddingHorizontal: 32,
     borderRadius: 70,
     alignItems: 'center',
  }
});
