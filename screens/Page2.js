import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import FilterDropdown from './FilterDropdown';
import FilteredCardScreen from './FilteredCardScreen';
import pic1 from '../photos/pic1.jpg';
import pic2 from '../photos/pic7.jpg';
import pic3 from '../photos/pic3.jpg';
import pic4 from '../photos/pic4.jpg';
import { useFonts } from 'expo-font';

const sampleData = [
  { id: 1, name: 'Deepti Kushwaha', age: 27, gender: 'Female', date: new Date(), image: pic1 ,bio:"She’s the kind of girl who plans weekends around sunsets, beaches, and good food. A die-hard non-veg lover with a soft spot for stray dogs and random adventures. Equal parts chill, curious, and a little bit chaotic in the best way."},
  { id: 2, name: 'Aman Verma', age: 25, gender: 'Male', date: new Date(Date.now() - 86400000), image: pic2,bio:"She’s the kind of boy who plans weekends around sunsets, beaches, and good food. A die-hard non-veg lover with a soft spot for stray dogs and random adventures. Equal parts chill, curious, and a little bit chaotic in the best way." },
  { id: 3, name: 'Sneha Patel', age: 24, gender: 'Female', date: new Date(Date.now() - 5 * 86400000), image: pic3,bio:"She’s the kind of girl who plans weekends around sunsets, beaches, and good food. A die-hard non-veg lover with a soft spot for stray dogs and random adventures. Equal parts chill, curious, and a little bit chaotic in the best way." },
  { id: 4, name: 'Ravika Kumar', age: 22, gender: 'Female', date: new Date(Date.now() - 15 * 86400000), image: pic4 ,bio:"She’s the kind of girl who plans weekends around sunsets, beaches, and good food. A die-hard non-veg lover with a soft spot for stray dogs and random adventures. Equal parts chill, curious, and a little bit chaotic in the best way." },
];

export default function Page2() {

    const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const [filter, setFilter] = useState('Yesterday');

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Interaction log</Text>

      <View style={styles.subRow}>
        <MaterialIcons name="find-replace" size={22} color="#8B8B8B" />
        <Text style={styles.subtitle}>See how many people you have crossed paths with.</Text>
      </View>

      <View style={styles.topRow}>
        <FilteredCardScreen filter={filter} data={sampleData} />
        <View style={{ position: 'absolute', top: 0, right: 16}}>
          <FilterDropdown onSelect={setFilter} initial={filter} />
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#fff', padding: 16 },
  title: { fontSize: 28, fontFamily: 'Aeonik-Bold',fontWeight: 900, color: '#111' },
  subRow: { flexDirection: 'row', alignItems: 'center', marginTop: 6 },
  subtitle: { fontSize: 16,fontFamily: 'Aeonik-Regular', color: '#8B8B8B', marginLeft: 6 },
  topRow: { marginTop: 10, flex: 1 },
});
