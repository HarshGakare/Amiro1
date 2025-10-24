import React, { useState, useEffect } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import LoginScreen from './screens/LoginScreen';
import SignupScreen from './screens/SignupScreen';
import Form1Screen from './screens/Form1Screen';
import Form2Screen from './screens/Form2Screen';
import Form3Screen from './screens/Form3Screen';
import Form4Screen from './screens/Form4Screen';
import Form5Screen from './screens/Form5Screen';
import Form6Screen from './screens/Form6Screen';
import Form7Screen from './screens/Form7Screen';
import HomeScreen from './screens/HomeScreen';
import ProfileScreen from './screens/ProfileScreen';
import LoaderScreen from './screens/LoaderScreen';
import LocationScreen from './screens/LocationScreen';
import CardStackScreen from './screens/CardStackScreen';
import ChatScreen from './screens/ChatScreen';

const Stack = createNativeStackNavigator();

export default function App() {
  const [userToken, setUserToken] = useState(null);
  const [profileComplete, setProfileComplete] = useState(false);
  const [locationCaptured, setLocationCaptured] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      const token = await AsyncStorage.getItem('userToken');
      const profile = await AsyncStorage.getItem('profileComplete');
      const location = await AsyncStorage.getItem('locationCaptured');

      if (token) setUserToken(token);
      if (token && profile === 'true') {
        setProfileComplete(true);
      }
      if (location === 'true') {
        setLocationCaptured(true);
      }

      setTimeout(() => setLoading(false), 2500);
    };
    loadData();
  }, []);

  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {
          loading ? (
          <Stack.Screen name="Loader" component={LoaderScreen} />
        ) : !userToken ? (
          <>
            <Stack.Screen name="Login">
              {(props) => <LoginScreen {...props} setUserToken={setUserToken} />}
            </Stack.Screen>
            <Stack.Screen name="Signup" component={SignupScreen} />
          </>
        ) : profileComplete ? (
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="Profile" component={ProfileScreen} />
            <Stack.Screen name="CardStack" component={CardStackScreen} />
            <Stack.Screen name="Chat" component={ChatScreen} /> 
          </>
        ) : (
          <>
            <Stack.Screen name="Form1" component={Form1Screen} />
            <Stack.Screen name="Form2" component={Form2Screen} />
            <Stack.Screen name="Form3" component={Form3Screen} />
            <Stack.Screen name="Form4" component={Form4Screen} />
            <Stack.Screen name="Form5" component={Form5Screen} />
             <Stack.Screen name="Form6" component={Form6Screen} />
                <Stack.Screen name="Form7" component={Form7Screen} />
             
            
            <Stack.Screen name="Location">
              {(props) => (
                <LocationScreen
                  {...props}
                  setLocationCaptured={setLocationCaptured}
                  setProfileComplete={setProfileComplete}
                />
              )}
            </Stack.Screen>
          </>
        )
        }
      </Stack.Navigator>
    </NavigationContainer>
  );
}
