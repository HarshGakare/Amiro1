import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList , Image} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useFonts } from 'expo-font';

export default function ChatScreen({ route, navigation }) {
  
    const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const { user } = route.params;
  const [messages, setMessages] = useState([
    { id: '1', text: "Hey, what's up with dog pics?", sender: 'user' },
  ]);
  const [newMessage, setNewMessage] = useState('');

  const sendMessage = () => {
    if (newMessage.trim() === '') return;
    const newMsg = { id: Date.now().toString(), text: newMessage, sender: 'me' };
    setMessages([...messages, newMsg]);
    setNewMessage('');
  };

  const renderItem = ({ item }) => (
    <View style={[styles.msgContainer, item.sender === 'me' ? styles.myMsg : styles.userMsg]}>
      <Text style={styles.msgText}>{item.text}</Text>
    </View>
  );

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={24} color="#000" />
        </TouchableOpacity>
        <View style={styles.profilePic} >
         <Image source={user.profilePic} style={styles.image} resizeMode="fit-contain" />
        </View>
        <Text style={styles.userName}>{user.name}</Text>
        <Ionicons name="call-outline" size={24} color="#000" style={{ marginLeft: 'auto', marginRight: 15 }} />
        <Ionicons name="videocam-outline" size={24} color="#000" />
      </View>

      <FlatList
        data={messages}
        renderItem={renderItem}
        keyExtractor={(item) => item.id}
        style={styles.chatArea}
      />

      <View style={styles.inputArea}>
        <TextInput
          style={styles.input}
          placeholder="Type a message..."
          value={newMessage}
          onChangeText={setNewMessage}
        />
        <TouchableOpacity onPress={sendMessage} style={styles.sendBtn}>
          <Ionicons name="send" size={22} color="#fff" />
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff' },
  header: { flexDirection: 'row', alignItems: 'center', padding: 15, borderBottomWidth: 0.5, borderColor: '#ccc', marginTop: 44 },
  profilePic: { width: 35, height: 35, borderRadius: 20, backgroundColor: '#ccc', marginHorizontal: 10 },
  userName: { fontSize: 16, fontWeight: '600' },
  chatArea: { flex: 1, padding: 10 },
  msgContainer: { padding: 10, borderRadius: 20, marginVertical: 5, maxWidth: '75%' },
  userMsg: { backgroundColor: '#eee', alignSelf: 'flex-start' },
  myMsg: { backgroundColor: '#007bff', alignSelf: 'flex-end' },
  msgText: { color: '#000' },
  inputArea: { flexDirection: 'row', padding: 10, borderTopWidth: 0.5, borderColor: '#ccc' },
  input: { flex: 1, padding: 10, backgroundColor: '#f0f0f0', borderRadius: 20 },
  sendBtn: { backgroundColor: '#007bff', padding: 12, borderRadius: 50, marginLeft: 10 },
  image: {width: "100%" , height: "100%", borderRadius: 50},
});
