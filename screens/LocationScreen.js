import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  Alert,
  ActivityIndicator,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Location from 'expo-location';
import { WebView } from 'react-native-webview';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

export default function LocationScreen({ navigation, setLocationCaptured, setProfileComplete }) {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });


  const [location, setLocation] = useState(null);
  const [address, setAddress] = useState('');
  const [loading, setLoading] = useState(false);
  const webViewRef = useRef(null);

  const getLocation = async () => {
    try {
      setLoading(true);
      const { status } = await Location.requestForegroundPermissionsAsync();
      if (status !== 'granted') {
        Alert.alert('Permission denied', 'Location access is required.');
        return;
      }

      const position = await Location.getCurrentPositionAsync({});
      const coords = {
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
      };

      const geo = await Location.reverseGeocodeAsync(coords);
      const place = geo[0];
      const formatted = place
        ? `${place.name || ''}, ${place.street || ''}, ${place.city || ''}, ${place.region || ''}, ${place.country || ''}`
        : 'Address not found';

      setLocation(coords);
      setAddress(formatted);

      if (webViewRef.current) {
        webViewRef.current.postMessage(JSON.stringify(coords));
      }
    } catch (e) {
      Alert.alert('Error', 'Failed to fetch location.');
    } finally {
      setLoading(false);
    }
  };

  const handleFinish = async () => {
    if (!location || !address) {
      Alert.alert('Error', 'Please get your location first.');
      return;
    }

    await AsyncStorage.setItem('userLocation', JSON.stringify(location));
    await AsyncStorage.setItem('userAddress', address);
    await AsyncStorage.setItem('locationCaptured', 'true');
    setLocationCaptured(true);
    setProfileComplete(true);
    navigation.replace('Home');
  };

  return (
    <View style={styles.container}>
      {/* Back Arrow */}
      <TouchableOpacity onPress={() => navigation.goBack()} style={{ marginBottom: 40 }}>
        <Image
          source={require('../photos/Back_arrow.png')}
          resizeMode="contain"
        />
      </TouchableOpacity>

      <Text style={styles.title}>Confirm Your Location</Text>

      <TouchableOpacity style={styles.button} onPress={getLocation}>
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={styles.buttonText}>Get Current Location</Text>
        )}
      </TouchableOpacity>

      <TextInput
        style={styles.input}
        value={address}
        placeholder="Live address"
        placeholderTextColor="#aaa"
        editable={false}
      />

      {location && (
        <WebView
          ref={webViewRef}
          originWhitelist={['*']}
          source={{ html: leafletHTML }}
          style={styles.map}
          onMessage={() => {}}
        />
      )}

      <TouchableOpacity onPress={handleFinish} style={styles.btnGradient}>
        <LinearGradient
          colors={['#716FF0', '#8545D9', '#C2479D', '#FB4865']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.gradientContainer}
        >
          <Text style={styles.btnText}>Submit</Text>
        </LinearGradient>
      </TouchableOpacity>
    </View>
  );
}

const leafletHTML = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8" />
  <title>Leaflet Map</title>
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link
    rel="stylesheet"
    href="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css"
  />
  <style>
    #map { height: 100%; width: 100%; }
    html, body { margin: 0; padding: 0; height: 100%; }
  </style>
</head>
<body>
  <div id="map"></div>
  <script src="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js"></script>
  <script>
    const map = L.map('map').setView([20.5937, 78.9629], 4);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; OpenStreetMap contributors'
    }).addTo(map);
    let marker = null;

    window.document.addEventListener('message', function(event) {
      const data = JSON.parse(event.data);
      const { latitude, longitude } = data;
      map.setView([latitude, longitude], 16);
      if (marker) {
        marker.setLatLng([latitude, longitude]);
      } else {
        marker = L.marker([latitude, longitude]).addTo(map);
      }
    });
  </script>
</body>
</html>
`;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 22,
    marginBottom: 20,
    textAlign: 'center',
   fontFamily: 'Aeonik-Bold',
   fontWeight: 900,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    marginVertical: 15,
    fontSize: 16,
    backgroundColor: '#f5f5f5',
    color: '#000',
  },
  map: {
    width: '100%',
    height: 250,
    borderRadius: 10,
    marginBottom: 20,
    overflow: 'hidden',
  },
  button: {
    backgroundColor: '#716FF0',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  buttonText: {
    color: '#fff',
    fontFamily: 'Aeonik-Bold',
    fontWeight: 900,
  },
  btnGradient: {
    borderRadius: 10,
    overflow: 'hidden',
    marginTop: 30,
    width: '100%',
  },
  gradientContainer: {
    paddingVertical: 14,
    borderRadius: 70,
    alignItems: 'center',
  },
  btnText: {
    color: '#fff',
    fontSize: 20,
    fontFamily: 'Aeonik-Bold',
    fontWeight: 600,
  },
});
