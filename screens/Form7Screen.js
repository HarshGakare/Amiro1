import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Image,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

export default function QuestionScreen() {
  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const navigation = useNavigation();

  const [form, setForm] = useState({
    passion: '',
    pets: '',
    karaoke: '',
    dinner: '',
    meeting: '',
    opinion: '',
    foodType: '',
    smoke: '',
    drink: '',
  });

  // handlers for each selection
  const handleSelectFood = (type) => setForm({ ...form, foodType: type });
  const handleSelectSmoke = (type) => setForm({ ...form, smoke: type });
  const handleSelectDrink = (type) => setForm({ ...form, drink: type });

  const handleNext = () => {
    navigation.navigate('Location', { formData: form });
  };

  return (
    <View style={styles.container}>
      {/* Back button */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 16 }}>
        <Image source={require('../photos/Back_arrow.png')} resizeMode="contain" />
      </TouchableOpacity>

      <ScrollView
        contentContainerStyle={styles.scrollContainer}
        showsVerticalScrollIndicator={false}
      >
        {/* Food Preference */}
        <Text style={styles.label}>What kind of person are you?</Text>
        <View style={styles.optionGroup}>
          {['Non-veg', 'Veg', 'Vegan'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.optionButton,
                form.foodType === type && styles.selectedOption,
              ]}
              onPress={() => handleSelectFood(type)}
            >
              <Text
                style={[
                  styles.optionText,
                  form.foodType === type && styles.selectedOptionText,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Smoke Preference */}
        <Text style={styles.label}>How often do you smoke?</Text>
        <View style={styles.optionGroup}>
          {[
            'Non-Smoker',
            'Social smoker',
            'Smoking when drinking',
            'Smoker',
            'Trying to quit',
          ].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.optionButton,
                form.smoke === type && styles.selectedOption,
              ]}
              onPress={() => handleSelectSmoke(type)}
            >
              <Text
                style={[
                  styles.optionText,
                  form.smoke === type && styles.selectedOptionText,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Drink Preference */}
        <Text style={styles.label}>How often do you drink?</Text>
        <View style={styles.optionGroup}>
          {[
            'Do not drink',
            'Sober',
            'On special occasions',
            'On weekends',
            'Most nights',
          ].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.optionButton,
                form.drink === type && styles.selectedOption,
              ]}
              onPress={() => handleSelectDrink(type)}
            >
              <Text
                style={[
                  styles.optionText,
                  form.drink === type && styles.selectedOptionText,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Question 1 */}
        <Text style={styles.label}>What’s something you are passionate about?</Text>
        <TextInput
          placeholder="Type here..."
          placeholderTextColor="#888"
          style={styles.input}
          value={form.passion}
          onChangeText={(text) => setForm({ ...form, passion: text })}
        />

        {/* Question 2 */}
        <Text style={styles.label}>Do you have any pets?</Text>
        <TextInput
          placeholder="Use commas to separate if you have more than one"
          placeholderTextColor="#888"
          style={styles.input}
          value={form.pets}
          onChangeText={(text) => setForm({ ...form, pets: text })}
        />

        {/* Question 3 */}
        <Text style={styles.label}>What’s your karaoke song?</Text>
        <TextInput
          placeholder="Type here..."
          placeholderTextColor="#888"
          style={styles.input}
          value={form.karaoke}
          onChangeText={(text) => setForm({ ...form, karaoke: text })}
        />

        {/* Question 4 */}
        <Text style={styles.label}>
          If you could have dinner with any fictional character, who would it be?
        </Text>
        <TextInput
          placeholder="Type here..."
          placeholderTextColor="#888"
          style={styles.input}
          value={form.dinner}
          onChangeText={(text) => setForm({ ...form, dinner: text })}
        />

        {/* Question 5 */}
        <Text style={styles.label}>What’s your approach to meeting in person?</Text>
        <TextInput
          placeholder="Type here..."
          placeholderTextColor="#888"
          style={styles.input}
          value={form.meeting}
          onChangeText={(text) => setForm({ ...form, meeting: text })}
        />

        {/* Question 6 */}
        <Text style={styles.label}>What’s your most controversial opinion?</Text>
        <TextInput
          placeholder="Type here..."
          placeholderTextColor="#888"
          style={styles.input}
          value={form.opinion}
          onChangeText={(text) => setForm({ ...form, opinion: text })}
        />

        {/* Next Button */}
        <TouchableOpacity onPress={handleNext} style={styles.btnGradient}>
          <LinearGradient
            colors={['#716FF0', '#8545D9', '#C2479D', '#FB4865']}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={styles.gradientContainer}
          >
            <View style={styles.btnBlack}>
              <Text style={styles.btnText}>Next</Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

// ---------------- Styles ----------------
const styles = StyleSheet.create({
  container: {
    flex: 1,
    marginTop: 32,
    padding: 16,
    backgroundColor: 'white',
    flexDirection: 'column',
  },
  scrollContainer: {
    paddingBottom: 100,
  },
  label: {
    fontSize: 23,
    marginBottom: 8,
    marginTop: 24,
    fontFamily: 'Aeonik-Regular',
    color: '#000',
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 10,
    fontSize: 18,
    color: '#000',
  },
  optionGroup: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 12,
  },
  optionButton: {
    borderWidth: 1,
    borderColor: '#ccc',
    paddingVertical: 8,
    paddingHorizontal: 20,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedOption: {
    backgroundColor: 'black',
    borderColor: 'black',
  },
  optionText: {
    fontSize: 15,
    color: '#000',
    fontFamily: 'Aeonik-Regular',
  },
  selectedOptionText: {
    color: 'white',
  },
  btnGradient: {
    borderRadius: 70,
    overflow: 'hidden',
    marginTop: 40,
    width: '100%',
  },
  gradientContainer: {
    borderRadius: 70,
    paddingBottom: 4,
  },
  btnBlack: {
    backgroundColor: '#000',
    width: '100%',
    paddingVertical: 12,
    paddingHorizontal: 32,
    borderRadius: 70,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 23,
    fontFamily: 'Aeonik-Regular',
    fontWeight: '600',
  },
});
