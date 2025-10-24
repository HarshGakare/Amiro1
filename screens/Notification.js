import React from "react";
import {
  View,
  Image,
  StyleSheet,
  TouchableOpacity,
  Text,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import pic from '../photos/pic4.jpg'
import { useFonts } from 'expo-font';

export default function HeaderSection() {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });


  return (
    <SafeAreaView >
      <View style={styles.header}>
        {/* Left: Profile photo */}
        <Image
          source={pic}
          style={styles.profilePic}
        />

        {/* Right: Notification icon with badge */}
        <TouchableOpacity style={styles.notificationWrapper}>
          <View style={styles.notificationIcon}>
            <Ionicons name="notifications-outline" size={32} color="#fff" />
          </View>

          {/* Gradient badge */}
          <LinearGradient
            colors={["#776DE9", "#EE4A74"]}
            style={styles.badge}
          >
            <Text style={styles.badgeText}>3</Text>
          </LinearGradient>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
 
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 20,
    paddingVertical: 12,
    zIndex: 10
   
  },
  profilePic: {
    width: 56,
    height: 56,
    borderRadius: 45,
  },
  notificationWrapper: {
    position: "relative",
  },
  notificationIcon: {
    backgroundColor: "#000",
    width: 56,
    height: 56,
    borderRadius: 45,
    justifyContent: "center",
    alignItems: "center",
  },
  badge: {
    position: "absolute",
    top: -3,
    right: -3,
    borderRadius: 10,
    paddingHorizontal: 5,
    paddingVertical: 2,
  },
  badgeText: {
    color: "#fff",
    fontSize: 10,
   fontFamily: 'Aeonik-Bold',
   fontWeight: 600,
  },
});
