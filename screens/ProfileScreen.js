import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  TouchableOpacity,
  Alert,
  Dimensions,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { useNavigation, CommonActions } from "@react-navigation/native";
import pic4 from "../photos/pic4.jpg";
import { useFonts } from 'expo-font';
const { height } = Dimensions.get("window");

export default function ProfileScreen() {

    const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const navigation = useNavigation();
  const [profile, setProfile] = useState(null);

  // Load profile data
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const f1 = JSON.parse(await AsyncStorage.getItem("form1"));
        const f2 = JSON.parse(await AsyncStorage.getItem("form2"));
        const f3 = JSON.parse(await AsyncStorage.getItem("form3"));
        setProfile({ ...f1, ...f2, photos: f3 || [] });
      } catch (error) {
        console.error("Error loading profile:", error);
      }
    };
    loadProfile();
  }, []);

  // Logout handler
  const handleLogout = async () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Logout",
        style: "destructive",
        onPress: async () => {
          await AsyncStorage.multiRemove(["userToken", "form1", "form2", "form3"]);
          navigation.dispatch(
            CommonActions.reset({
              index: 0,
              routes: [{ name: "Login" }],
            })
          );
        },
      },
    ]);
  };

  if (!profile) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#6C63FF" />
        <Text style={styles.loadingText}>Loading Profile...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Top Profile Image */}
      <View style={styles.imageContainer}>
        <Image source={pic4} style={styles.profileImage} />
        <View style={styles.overlayInfo}>
          <Text style={styles.name}>
            {profile.name || "Ravika Kumar"}, {profile.age || "27"}
          </Text>
          <Text style={styles.location}>
            {profile.city || "Bhopal"}, {profile.state || "Madhya Pradesh"}
          </Text>
        </View>
      </View>

      {/* Bottom Scrollable Section */}
      <View style={styles.bottomSheet}>
        <ScrollView
          contentContainerStyle={styles.bottomCard}
          showsVerticalScrollIndicator={false}
        >
          {/* Drag Handle */}
          <View style={styles.dragHandle} />

          {/* About Section */}
          <Text style={styles.sectionTitle}>About</Text>
          <Text style={styles.aboutText}>
            {profile.about ||
              "A good listener. I love having a good talk to know each other better."}
          </Text>

          {/* Things to know */}
          <Text style={[styles.sectionTitle, { marginTop: 20 }]}>
            Things to know
          </Text>
          <View style={styles.tagContainer}>
            {profile.thingsToKnow
              ? profile.thingsToKnow.map((tag, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))
              : [
                  "Beach person",
                  "Non-Smoker",
                  "Do not drink",
                  "I like openness",
                  "Vegetarian",
                ].map((tag, index) => (
                  <View key={index} style={styles.tag}>
                    <Text style={styles.tagText}>{tag}</Text>
                  </View>
                ))}
          </View>

         
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#666",
  },
  imageContainer: {
    height: height * 0.55,
    width: "100%",
  },
  profileImage: {
    width: "100%",
    height: "100%",
  },
  overlayInfo: {
    position: "absolute",
    bottom: 40,
    left: 20,
  },
  name: {
    fontSize: 28,
    fontFamily: 'Aeonik-Bold',
    fontWeight: 900,
    color: "#fff",
  },
  location: {
    fontSize: 20,
    color: "#fff",
    marginTop: 4,
  },
  bottomSheet: {
    flex: 1,
    marginTop: -35, // overlap the image slightly
    backgroundColor: "#fff",
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
  },
  bottomCard: {
    padding: 20,
    paddingBottom: 100,
  },
  dragHandle: {
    alignSelf: "center",
    width: 63,
    height: 6,
    backgroundColor: "#D9D9D9",
    borderRadius: 50,
    marginBottom: 15,
    marginTop: 10,
  },
  sectionTitle: {
    fontSize: 28,
   fontFamily: 'Aeonik-Bold',
   fontWeight: 900,
    marginBottom: 13,
    color: "#000",
  },
  aboutText: {
    fontSize: 20,
    fontFamily: 'Aeonik-Regular',
    color: "#818181",
    lineHeight: 26,
  },
  tagContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    marginTop: 10,
  },
  tag: {
    backgroundColor: "#000",
    borderRadius: 25,
    paddingVertical: 8,
    paddingHorizontal: 15,
    margin: 4,
  },
  tagText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: 'Aeonik-Bold',
    fontWeight: 900,
  },
 
});
