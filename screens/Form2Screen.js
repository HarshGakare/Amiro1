import React, { useState } from 'react';
import { View, TextInput, Button, StyleSheet, Platform, Text, TouchableOpacity, Alert, Modal, FlatList,Image } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { LinearGradient } from 'expo-linear-gradient'
import { useFonts } from 'expo-font';
export default function Form2Screen({ navigation }) {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });


  const [hobbies, setHobbies] = useState('');
  const [favFood, setFavFood] = useState('');
  const [favSport, setFavSport] = useState('');


  const next = async () => {
    // if (!hobbies || !favFood || !favSport) {
    //   Alert.alert('All fields are required');
    //   return;
    // }
    // const data = { hobbies, favFood, favSport };
    // await AsyncStorage.setItem('form2', JSON.stringify(data));
    navigation.navigate('Form3');
  };

  return (
    <View style={styles.container}>
    <View>
       <TouchableOpacity onPress={() => navigation.goBack()} style={{marginBottom: 40,}}>
        <Image
            source={require('../photos/Back_arrow.png')}
            resizeMode="contain"
          />
      </TouchableOpacity>
     <View style={styles.inputWrapper} >
        <View>
       <Text style={styles.labelText} >What’s your hobbies?</Text>

      <TextInput placeholder="Hobbies" value={hobbies} onChangeText={setHobbies} style={styles.input} /> 

       </View>

 <View>
<Text style={styles.labelText} >What’s favorite food?</Text>     
      <TextInput placeholder="favFood" value={favFood} onChangeText={setFavFood} style={styles.input} /> 
</View>

<View>
<Text style={styles.labelText} >What’s favorite sport?</Text>     
     <TextInput placeholder="favSport" value={favSport} onChangeText={setFavSport} style={styles.input} /> 
</View>
     </View>
</View>


        <TouchableOpacity  onPress={next} style={styles.btnGradient}>
  <LinearGradient
    colors={['#716FF0', '#8545D9','#C2479D' ,'#FB4865']}
    start={{ x: 0, y: 0 }}
    end={{ x: 1, y: 0 }}
    style={styles.gradientContainer}
  >
  
      <View style ={styles.btnblack}>
      <Text style={styles.btnText1}>Next </Text>
  </View>

  </LinearGradient>
</TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flexGrow: 1,
     marginTop: 32,
     padding: 16,
  justifyContent: 'space-between'
    },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)'
  },
  modalContent: {
    backgroundColor: 'white',
    margin: 20,
    padding: 20,
    borderRadius: 10
  },
  modalItem: {
    padding: 15,
    fontSize: 16,
    fontFamily: 'Aeonik-Regular',
    borderBottomWidth: 1,
    borderColor: '#ccc'
  },
    input: {
    borderWidth: 1,
    borderColor: "#B3B3B3",
    paddingVertical: 12,
    paddingHorizontal: 8,
    borderRadius: 8,
    alignItems: 'top',
    color: "#C0C0C0"
  },
  labelText: {
    fontSize: 23,
        marginBottom:8,
        fontFamily: 'Aeonik-Regular',
  },
   inputWrapper:{
    flexDirection: "column",
    gap: 20,
    marginTop:32,
    marginBottom: 32
  },
     btnGradient: {
    borderRadius: 10,
    overflow: 'hidden',
    marginVertical: 20,
  },
  gradientContainer: {
    paddingBottom: 4,
    borderRadius: 70,
    
  },
  btnText1: {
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
