import React, { useState } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import SwipeCardDeck from './SwipeCardDeck';
import BottomNavigation from './BottomNavigation';
import Page2 from './Page2';
import Page3 from './MessageListScreen';
import ProfileScreen from './ProfileScreen';
import Page5 from '../screens/page2profilecard';
import Setting from '../screens/SettingsScreen.js';
import Notification from '../screens/Notification.js';
const Page4 = () => <Text style={styles.page}>This is Page 4</Text>;
import { useFonts } from 'expo-font';

export default function HomeScreen({ setUserToken }) {

  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const [selectedTab, setSelectedTab] = useState(0);

  const renderContent = () => {
    switch (selectedTab) {
      case 0:
        return <View style={styles.container2}>   
        <Notification />
        <SwipeCardDeck /> 
        </View>;
      case 1:
        return <Page5 />;
      case 2:
        return <Page2 />;
      case 3:
        return <Page3 />;
      case 4:
        return <ProfileScreen />;
      default:
        return <Setting />;
    }
  };

  return (
    <View style={styles.container}>
      {renderContent()}
      <BottomNavigation
        selectedIndex={selectedTab}
        setSelectedIndex={setSelectedTab}
      />
    </View>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingBottom: 44,
    paddingTop: 28,
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: '#fff',
  },
    container2: {
    flex: 1,
    backgroundColor: "#fff",
    position: "relative",
    flexDirection : 'column',
    justifyContent: "space-between"
  },
  page: {
    fontSize: 20,
    textAlign: 'center',
    marginTop: 100,
    fontFamily: 'Aeonik-Regular',
  },
});
