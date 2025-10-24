import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

export default function HomeScreen() {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });


  const navigation = useNavigation();
  const [selected, setSelected] = useState(null);

  const handleNext = () => {
    if (selected) {
      navigation.navigate('Form7', { choice: selected });
    }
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
      <Text style={styles.title}>What kind of person are you?</Text>

      <View style={styles.optionsContainer}>
        {/* Beach Option */}
        <TouchableOpacity
          style={[styles.option, selected === 'Beach' && styles.selected]}
          onPress={() => setSelected('Beach')}
        >
          <Image
            source={require('../photos/Beach.png')}
            style={styles.image}
          />
          <View style={styles.overlay}>
            <Text style={styles.label}>Beach</Text>
          </View>
        </TouchableOpacity>

        {/* Mountain Option */}
        <TouchableOpacity
          style={[styles.option, selected === 'Mountain' && styles.selected]}
          onPress={() => setSelected('Mountain')}
        >
          <Image
            source={require('../photos/mountain.png')}
            style={styles.image}
          />
          <View style={styles.overlay}>
            <Text style={styles.label}>Mountain</Text>
          </View>
        </TouchableOpacity>
      </View>

      </View>

       <TouchableOpacity onPress={handleNext} style={styles.btnGradient}>
        <LinearGradient
          colors={['#716FF0', '#8545D9', '#C2479D', '#FB4865']}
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
    backgroundColor: 'white', 
   justifyContent: 'space-between',
     marginTop: 32,
     padding: 16,
  },
  title: { 
    fontSize: 33, 
    fontFamily: 'Aeonik-Bold',
    fontWeight: 900,
    marginBottom: 40, 
    // textAlign: 'center' 
  },
  optionsContainer: { 
    flexDirection: 'row', 
    justifyContent: 'center',
    alignItems:'center',
    gap: 8
  },
  option: { 
    borderRadius: 16, 
    flex: 1,
    overflow: 'hidden', 
    borderWidth: 2, 
    borderColor: 'transparent', 
    position: 'relative' ,
    color: 'white'
  },
  selected: { 
    borderColor: '#000' 
  },
  image: { 
    width:'100%',
    height: 147
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'rgba(0,0,0,0.25)', // translucent dark overlay for contrast
  },
  label: { 
    color: 'white', 
    fontSize: 23, 
    fontFamily: 'Aeonik-Regular',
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
