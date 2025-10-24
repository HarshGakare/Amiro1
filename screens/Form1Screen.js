import React, { useState } from 'react';
import {
  View,
  TextInput,
  Button,
  StyleSheet,
  Platform,
  Text,
  TouchableOpacity,
  Alert,
  Modal,
  FlatList,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import DateTimePicker from '@react-native-community/datetimepicker';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

export default function Form1Screen({ navigation }) {
  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const [name, setName] = useState('');
  const [dob, setDob] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');
  const [genderModal, setGenderModal] = useState(false);

  const genderOptions = ['Man', 'Woman', 'Other'];

  const onChange = (event, selectedDate) => {
    const currentDate = selectedDate || dob;
    setShowPicker(false);
    setDob(currentDate);
  };

  const next = async () => {
    // Uncomment when you want validation
    // if (!name || !dob || !phone || !gender) {
    //   Alert.alert('All fields are required');
    //   return;
    // }

    // const data = { name, dob: dob.toDateString(), phone, gender };
    // await AsyncStorage.setItem('form1', JSON.stringify(data));

    navigation.navigate('Form2');
  };

  if (!fontsLoaded) {
    return <View style={{ flex: 1, backgroundColor: '#fff' }} />;
  }

  return (
    <View style={styles.container}>
      {/* Header with Back Button */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 30 }}>
        <Image source={require('../photos/Back_arrow.png')} resizeMode="contain" />
      </TouchableOpacity>

      {/* Header Text */}
      <View style={styles.header}>
        <Text style={styles.topText}>We need your basic details</Text>
        <Text style={styles.text2}>
          This information will help us set up your perfect profile for our app.
        </Text>
      </View>

      {/* Inputs */}
      <View style={styles.inputWrapper}>
        {/* Name */}
        <View>
          <Text style={styles.labelText}>What’s your name?</Text>
          <TextInput
            placeholder="Name"
            placeholderTextColor="#888"
            value={name}
            onChangeText={setName}
            style={styles.input}
          />
        </View>

        {/* Date of Birth */}
        <View>
          <Text style={styles.labelText}>When were you born?</Text>
          <TouchableOpacity onPress={() => setShowPicker(true)} style={styles.input}>
            <Text style={{ color: '#000' }}>{dob.toDateString()}</Text>
          </TouchableOpacity>
          {showPicker && (
            <DateTimePicker
              value={dob}
              mode="date"
              display="default"
              onChange={onChange}
            />
          )}
        </View>

        {/* Phone */}
        <View>
          <Text style={styles.labelText}>Enter your phone number</Text>
          <TextInput
            placeholder="Phone"
            placeholderTextColor="#888"
            value={phone}
            onChangeText={setPhone}
            keyboardType="phone-pad"
            style={styles.input}
          />
        </View>

        {/* Gender */}
        <View>
          <Text style={styles.labelText}>Select Gender</Text>
          <TouchableOpacity
            onPress={() => setGenderModal(true)}
            style={styles.input}
          >
            <Text style={{ color: gender ? '#000' : '#888' }}>
              {gender || 'Select Gender'}
            </Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Gender Modal */}
      <Modal visible={genderModal} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.modalContent}>
            <FlatList
              data={genderOptions}
              keyExtractor={(item) => item}
              renderItem={({ item }) => (
                <TouchableOpacity
                  onPress={() => {
                    setGender(item);
                    setGenderModal(false);
                  }}
                >
                  <Text style={styles.modalItem}>{item}</Text>
                </TouchableOpacity>
              )}
            />
            <Button title="Cancel" onPress={() => setGenderModal(false)} />
          </View>
        </View>
      </Modal>

      {/* Next Button */}
      <TouchableOpacity onPress={next} style={styles.btnGradient}>
        <LinearGradient
          colors={['#716FF0', '#8545D9', '#C2479D', '#FB4865']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientContainer}
        >
          <View style={styles.btnBlack}>
            <Text style={styles.btnText1}>Next</Text>
          </View>
        </LinearGradient>
      </TouchableOpacity>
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
    // justifyContent: 'space-between',
  },
  header: {
    marginBottom: 24,
  },
  topText: {
    fontSize: 33,
    fontFamily: 'Aeonik-Bold',
    fontWeight: '900',
    lineHeight: 38,
    color: '#000',
  },
  text2: {
    marginTop: 16,
    fontSize: 18,
    fontFamily: 'Aeonik-Regular',
    fontWeight: '600',
    color: '#666666',
  },
  labelText: {
    fontSize: 21,
    marginBottom: 8,
    fontFamily: 'Aeonik-Regular',
    color: '#000',
  },
  inputWrapper: {
    flexDirection: 'column',
    gap: 20,
    marginTop: 16,
    marginBottom: 32,
  },
  input: {
    borderWidth: 1,
    borderColor: '#B3B3B3',
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 8,
    justifyContent: 'center',
    color: '#000',
  },
  modalContainer: {
    flex: 1,
    justifyContent: 'center',
    backgroundColor: 'rgba(0,0,0,0.5)',
    paddingHorizontal: 24,
  },
  modalContent: {
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 20,
    elevation: 4,
  },
  modalItem: {
    padding: 15,
    fontSize: 16,
    borderBottomWidth: 1,
    borderColor: '#eee',
    fontFamily: 'Aeonik-Regular',
    color: '#000',
  },
  btnGradient: {
    borderRadius: 70,
    overflow: 'hidden',
    marginVertical: 20,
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
  btnText1: {
    color: '#fff',
    fontSize: 23,
    fontFamily: 'Aeonik-Bold',
    fontWeight: '600',
  },
});
