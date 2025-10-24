import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, Dimensions } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useFonts } from "expo-font";

import pic2 from "../photos/pic1.jpg";
import thumb from "../photos/ThumbsUp.png";

const { width, height } = Dimensions.get("window");

export default function ProfileCard() {
  const [fontsLoaded] = useFonts({
    "Aeonik-Bold": require("../assets/fonts/AeonikTRIAL-Bold.otf"),
    "Aeonik-Regular": require("../assets/fonts/AeonikTRIAL-Regular.otf"),
    "Aeonik-Light": require("../assets/fonts/AeonikTRIAL-Light.otf"),
  });

  if (!fontsLoaded) return null;

  return (
    <View style={styles.container}>
      <View style={styles.card}>
        <Image source={pic2} style={styles.image} resizeMode="cover" />

        <LinearGradient
          colors={["transparent", "rgba(0,0,0,0.7)"]}
          style={styles.gradient}
        />

        <View style={styles.infoContainer}>
          <View style={{ flex: 1, paddingRight: 10 }}>
            <Text style={styles.name}>Aisha Shrivastava (27)</Text>

            <View style={styles.tags}>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Beach person</Text>
              </View>
              <View style={styles.tag}>
                <Text style={styles.tagText}>Non-vegetarian</Text>
              </View>
            </View>
          </View>

          <TouchableOpacity style={styles.likeButton} activeOpacity={0.8}>
            <Image source={thumb} style={styles.thumb} resizeMode="contain" />
          </TouchableOpacity>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    padding: width * 0.04,
  },
  card: {
    width: "100%",
    height: '100%',
    borderRadius: 20,
    overflow: "hidden",
  },
  image: {
    width: "100%",
    height: "100%",
    position: "absolute",
  },
  gradient: {
    position: "absolute",
    bottom: 0,
    width: "100%",
    height: "45%",
  },
  infoContainer: {
    position: "absolute",
    bottom: height * 0.03,
    left: width * 0.05,
    right: width * 0.05,
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
  },
  name: {
    color: "#fff",
    fontSize: width * 0.055, // Scales with screen width
    fontFamily: "Aeonik-Bold",
    marginBottom: 10,
  },
  tags: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 8,
  },
  tag: {
    backgroundColor: "#fff",
    borderRadius: 20,
    paddingHorizontal: width * 0.03,
    paddingVertical: width * 0.015,
  },
  tagText: {
    color: "#000",
    fontFamily: "Aeonik-Regular",
    fontSize: width * 0.035,
  },
  likeButton: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: width * 0.045,
    justifyContent: "center",
    alignItems: "center",
  },
  thumb: {
    width: width * 0.07,
    height: width * 0.07,
  },
});
