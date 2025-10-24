import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image, Dimensions } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

const OPTIONS = [
  'Long-term partner',
  'Long-term, open to short',
  'Short-term, open to long',
  'Short-term fun',
];

const SCREEN_WIDTH = Dimensions.get('window').width;
const CARD_MARGIN = 8;
const NUM_COLUMNS = 2;
const CARD_WIDTH = (SCREEN_WIDTH - 40 - CARD_MARGIN * 2 * NUM_COLUMNS) / NUM_COLUMNS; // 40 = paddingHorizontal of container

export default function Form4Screen() {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });


  const navigation = useNavigation();
  const [selectedOption, setSelectedOption] = useState(null);

  const handleSelect = (option) => {
    setSelectedOption(option);
  };

  const handleNext = async () => {
    // Save selection to AsyncStorage if needed
    // await AsyncStorage.setItem('form4', JSON.stringify({ relationshipType: selectedOption }));
    navigation.navigate('Form5');
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View>
        <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 40 }}>
          <Image
            source={require('../photos/Back_arrow.png')}
            resizeMode="contain"
          />
        </TouchableOpacity>

        <Text style={styles.title}>What kind of relationship you are looking for?</Text>

        <View style={styles.optionsContainer}>
          {OPTIONS.map((option, index) => (
            <TouchableOpacity
              key={index}
              style={[
                styles.optionCard,
                { width: CARD_WIDTH }, // set width dynamically
                selectedOption === option && styles.selectedCard
              ]}
              onPress={() => handleSelect(option)}
            >
              <Text
                style={[
                  styles.optionText,
                  selectedOption === option && styles.selectedText
                ]}
              >
                {option}
              </Text>
            </TouchableOpacity>
          ))}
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
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#F5F6FA',
    flexGrow: 1,
    marginTop: 32,
    alignItems: 'center',
    justifyContent: 'space-between'
  },
  title: {
    fontSize: 28,
    fontFamily: 'Aeonik-Bold',
    fontWeight: 900,
    color: '#000',
    marginBottom: 28,
    textAlign: 'center',
  },
  optionsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'center',
  },
  optionCard: {
    backgroundColor: '#fff',
    // paddingVertical: 20,
    //  borderWidth: 1,
    borderRadius: 12,
    height: 147,
    margin: 8,
    padding: 4,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    borderColor: "E7E7E7",
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  selectedCard: {
    backgroundColor: '#000',
  },
  optionText: {
    textAlign: 'center',
    fontSize: 20,
    color: '#000',
    fontFamily: 'Aeonik-Regular',
  },
  selectedText: {
    color: '#fff',
    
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
