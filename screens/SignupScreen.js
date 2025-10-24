import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet,TouchableOpacity, } from 'react-native';
import { AuthService } from '../auth/AuthService';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

export default function SignupScreen({ navigation }) {

    const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');

  const signup = async () => {
    // 🛡️ Validate input fields
    if (!email || !password || !username || !phone) {
      Alert.alert('Error', 'All fields are required');
      return;
    }

    try {
      await AuthService.signup(email, password, username, phone);
      Alert.alert('Success', 'Account created. Please login.');
      navigation.navigate('Login');
    } catch (err) {
      Alert.alert('Signup Failed', err.message);
    }
  };

  return (
    <View style={{ padding: 20 ,marginTop: 62}}>
     <View style={ styles.inputWrapper}>
     <View>
    <Text style={styles.labelText}>Username </Text>
      <TextInput
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        style={ styles.input}
      />
</View>

<View>

      <Text style={styles.labelText} >Phone Number </Text>
      <TextInput
        placeholder="Phone Number"
        value={phone}
        keyboardType="phone-pad"
        onChangeText={setPhone}
         style={ styles.input}
      />
</View>

<View>
      <Text style={styles.labelText}> Email </Text>
      <TextInput
        placeholder="Email"
        value={email}
        keyboardType="email-address"
        onChangeText={setEmail}
       style={ styles.input}
      />
</View>

<View>
      <Text style={styles.labelText}>Password </Text>
      <TextInput
        placeholder="Password"
        value={password}
        secureTextEntry
        onChangeText={setPassword}
        style={ styles.input}
      />
</View>
</View>

       <TouchableOpacity onPress={signup} style={styles.btnGradient}>
  <LinearGradient
    colors={['#716FF0', '#8545D9','#C2479D' ,'#FB4865']}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
    style={styles.gradientContainer}
  >
  
    <Text style={styles.btnText1}>Sign up</Text>
  </LinearGradient>
</TouchableOpacity>

    </View>
  );
}


const styles = StyleSheet.create({ 

btnGradient: {
    borderRadius: 10,
    overflow: 'hidden',
    marginVertical: 20,
  },
  gradientContainer: {
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 70,
    alignItems: 'center',
  },
  btnText1: {
    color: '#fff',
    fontSize: 23,
    fontFamily: 'Aeonik-Bold',
    fontWeight: 600,
  },
    inputWrapper:{
    flexDirection: "column",
    gap: 20,
  // marginTop:32,
  },
  input: {
    borderWidth: 1,
    borderColor: "#B3B3B3",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'center',
    color: "#C0C0C0"

  },
  labelText: {
    fontSize: 23,
    fontFamily: 'Aeonik-Regular',
  },

})
