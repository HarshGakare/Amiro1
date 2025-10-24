import React, { useState } from 'react';
import { View, Text , TextInput, Button, Alert , StyleSheet,TouchableOpacity, } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthService } from '../auth/AuthService';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

export default function LoginScreen({ navigation, setUserToken }) {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });


  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const login = async () => 
  
  { if (!email || !password ) {
      Alert.alert('Error', 'All fields are required');
      return;
    }


    try {
      const token = await AuthService.login(email, password);
      await AsyncStorage.setItem('userToken', token);
      setUserToken(token);
    } catch (err) {
      Alert.alert('Login Failed', err.message);
    }
  };

  return (
    <View style={{ padding: 20 , marginTop: 62}}>
    <Text style={ styles.topText}>
    Let's get you new 
     </Text>
     <Text style={ styles.topText}>
     account
     </Text>
     <View style={ styles.inputWrapper}>
     <View > 
     <Text style={styles.labelText} >Email </Text>
      <TextInput style={ styles.input} placeholder="Enter your email address" value={email} onChangeText={setEmail} />
     </View>
      <View> 
      <Text style={styles.labelText}>Password </Text>
      <TextInput style={ styles.input} placeholder="Enter your password" value={password} secureTextEntry onChangeText={setPassword} />
      </View>
      </View>
    <TouchableOpacity onPress={login} style={styles.btnGradient}>
  <LinearGradient
    colors={['#716FF0', '#8545D9','#C2479D' ,'#FB4865']}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
    style={styles.gradientContainer}
  >
  
    <Text style={styles.btnText1}>Login</Text>
  </LinearGradient>
</TouchableOpacity>

<View style={styles.orSec} >
<View style={styles.line} > </View> <Text style={styles.orText}>OR</Text> <View style={styles.line}> </View>
 </View>

   <TouchableOpacity onPress={() => navigation.navigate('Signup')}  style={styles.btnSimple}>
 
    <Text style={styles.btnText2}>Create new account</Text>

</TouchableOpacity>
  <TouchableOpacity style={styles.btnSimple}>
 
    <Text style={styles.btnText2}>Continue with Google</Text>

</TouchableOpacity>

    <View style={styles.btText}>
  <Text style={styles.bottomText}>
  By creating an account or signing in, you agree to out <Text style={styles.bottomText2}>terms and conditions.</Text> Learn how we process your data in our <Text style={styles.bottomText2}>privacy policy</Text> and <Text style={styles.bottomText2}>cookies.</Text>
   </Text>
   </View>
    </View>
  );
}

const styles = StyleSheet.create({

  topText:{
    fontSize: 33,
    fontFamily: 'Aeonik-Bold',
    fontWeight: 900,
  },
  inputWrapper:{
    flexDirection: "column",
    gap: 20,
    marginTop:32,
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
 fontFamily: 'Aeonik-Medium',
 fontWeight: 600,
  },
    btnText2: {
    color: '#000',
    fontSize: 19,
   fontFamily: 'Aeonik-Bold',
   fontWeight: 600,
  },
  btnSimple:{
    borderColor: '#000',
    borderWidth: 1,
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 8,
  },
  btText:{
    marginTop: 56
  },
  bottomText: {
    fontSize: 14,
    color: "#727272",
   fontFamily: 'Aeonik-Regular',
  },
  bottomText2: {
    color: "#000",
    textDecorationLine: "underline",
  },
  line: {
    height: 2,
    width: "47%",
    backgroundColor: "#C0C0C0",
    
  },orSec: {
    flexDirection: "row",
    width: "full",
    alignItems: "center" ,
    gap: 4,
    marginBottom: 20
  },
  orText: {
  color: "#C0C0C0"
  }
})

