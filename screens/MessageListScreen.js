import React, { useState } from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  FlatList,
  Modal,
  TextInput,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { useFonts } from 'expo-font';

import pic1 from "../photos/pic2.jpg";
import pic2 from "../photos/pic3.jpg";
import pin from "../photos/pin.png";

const messages = [
  {
    id: "1",
    name: "Disha Bharadwaj",
    lastMessage: "What is your favorite restaurant?",
    time: "3 mins ago",
    profilePic: pic1,
  },
  {
    id: "2",
    name: "Aman Verma",
    lastMessage: "Hey, how are you?",
    time: "5 mins ago",
    profilePic: pic2,
  },
];

export default function FlagMomentScreen() {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });



  const navigation = useNavigation();
  const [overlayVisible, setOverlayVisible] = useState(false);
  const [inputText, setInputText] = useState("");

  const renderItem = ({ item }) => (
    <TouchableOpacity
      style={styles.messageItem}
      onPress={() => navigation.navigate("Chat", { user: item })}
    >
      <Image source={item.profilePic} style={styles.profilePic} />
      <View style={styles.messageTextContainer}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.preview}>{item.lastMessage.slice(0, 30)}...</Text>
      </View>
      <Text style={styles.time}>{item.time}</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      {/* -------- Header -------- */}
      <Text style={styles.header}>Flag a moment</Text>

      {/* -------- Pin my location -------- */}
      <TouchableOpacity
        style={styles.pinRow}
        onPress={() => setOverlayVisible(true)}
      >
        <LinearGradient colors={["#756EEC", "#F14871"]} style={styles.gradientBorder}>
          <View style={styles.innerCircle}>
            <Image source={pic1} style={styles.pinImage} />
          </View>
        </LinearGradient>

        <View style={styles.pinTextContainer}>
          <Text style={styles.pinTitle}>Pin my location</Text>
          <View style={styles.locationRow}>
            <Image source={pin} style={{ width: 8, height: 12 }} />
            <Text style={styles.locationText}>
              Currently at Starbucks, DB mall, bhopal
            </Text>
          </View>
        </View>
      </TouchableOpacity>

      {/* -------- Messages -------- */}
      <Text style={[styles.header, { marginTop: 30 }]}>Messages</Text>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        showsVerticalScrollIndicator={false}
      />

      {/* -------- Overlay (shows input + button) -------- */}
      <Modal transparent visible={overlayVisible} animationType="fade">
        <View style={styles.overlayContainer}>

          {/* Overlay content */}
          <View style={styles.overlayContent}>
            <View style={styles.inputBox}>
              <TextInput
                placeholder="Type here..."
                placeholderTextColor="#8f8f8f"
                value={inputText}
                onChangeText={setInputText}
                style={styles.textInput}
              />
            </View>


            <TouchableOpacity  style={styles.btnGradient}>
        <LinearGradient
          colors={['#716FF0', '#8545D9', '#C2479D', '#FB4865']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientContainer}
        >
          <View style ={styles.btnblack}>
      <Text style={styles.btnText}>Flag a moment</Text>
  </View>
        </LinearGradient>
      </TouchableOpacity>
          </View>

          {/* Close Button */}
          <TouchableOpacity
            style={styles.closeButton}
            onPress={() => setOverlayVisible(false)}
          >
            <Ionicons name="close-circle" size={45} color="#000" />
          </TouchableOpacity>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 16,
    paddingHorizontal: 16,
  },
  header: {
    fontSize: 26,
   fontFamily: 'Aeonik-Bold',
   fontWeight: 900,
    marginBottom: 10,
    color: "#000",
  },

  // Pin Section
  pinRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 10,
  },
  gradientBorder: {
    width: 66,
    height: 66,
    borderRadius: 33,
    alignItems: "center",
    justifyContent: "center",
  },
  innerCircle: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
  },
  pinImage: {
    width: 56,
    height: 56,
    borderRadius: 28,
  },
  pinTextContainer: {
    marginLeft: 12,
  },
  pinTitle: {
    fontSize: 18,
   fontFamily: 'Aeonik-Bold',
   fontWeight: 900,
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 3,
  },
  locationText: {
    fontSize: 14,
    color: "#818181",
    marginLeft: 5,
    fontFamily: 'Aeonik-Regular',
  },

  // Message Section
  messageItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 0.3,
    borderColor: "#ccc",
  },
  profilePic: {
    width: 55,
    height: 55,
    borderRadius: 50,
    marginRight: 10,
  },
  messageTextContainer: {
    flex: 1,
  },
  name: {
    fontSize: 18,
   fontFamily: 'Aeonik-Bold',
   fontWeight: 600,
  },
  preview: {
    fontSize: 14,
    color: "#818181",
    fontFamily: 'Aeonik-Regular',
  },
  time: {
    fontSize: 13,
    color: "#6B6B6B",
    fontFamily: 'Aeonik-Bold',
    fontWeight: 900,
  },

  // Overlay
  overlayContainer: {
    flex: 1,
    backgroundColor: "rgba(255,255,255,0.8)",
    alignItems: "center",
    justifyContent: "center",
  },

  overlayContent: {
    width: "75%",
    alignItems: "center",
  },
  inputBox: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 15,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 6,
    elevation: 6,
    marginBottom: 15,
  },
  textInput: {
    fontSize: 18,
    color: "#000",
    fontFamily: 'Aeonik-Regular',
  },
  closeButton: {
    position: "absolute",
    top: 20,
    right: 20,
  },
  btnGradient: {
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 30,
    width: '100%',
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
