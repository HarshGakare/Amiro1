// screens/LoaderScreen.js
import React, { useEffect, useRef, useState } from 'react';
import { View, Animated, StyleSheet, Easing, Image, Text } from 'react-native';
import logo from '../photos/amiro_logo.png';
import MaskedView from '@react-native-masked-view/masked-view';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

export default function LoaderScreen() {

 const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  
  const iconTranslateY = useRef(new Animated.Value(-200)).current;
  const textOpacity = useRef(new Animated.Value(0)).current;
  const [showText, setShowText] = useState(false);

  useEffect(() => {
    Animated.timing(iconTranslateY, {
      toValue: 0,
      duration: 1000,
      easing: Easing.out(Easing.exp),
      useNativeDriver: true,
    }).start(() => {
      setShowText(true);
      Animated.timing(textOpacity, {
        toValue: 1,
        duration: 300,
        easing: Easing.ease,
        useNativeDriver: true,
      }).start();
    });
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View style={{ transform: [{ translateY: iconTranslateY }] }}>
        <Image source={logo} style={{ width: 100, height: 100, borderRadius: 10 }} />
      </Animated.View>

      {showText && (
        <Animated.View style={{ opacity: textOpacity, marginTop: 30 }}>
          {/* First Line */}
          <View style={styles.row}>
            <Text style={styles.text}>Find your </Text>
            <MaskedView maskElement={<Text style={styles.maskText}>Significant</Text>}>
              <LinearGradient colors={['#716FF0', '#F94867']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                <Text style={styles.transparentText}>Significant</Text>
              </LinearGradient>
            </MaskedView>
          </View>

          {/* Second Line */}
          <View style={styles.row}>
            <MaskedView maskElement={<Text style={styles.maskText}>Other</Text>}>
              <LinearGradient colors={['#716FF0', '#F94867']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 0 }}>
                <Text style={styles.transparentText}>Other</Text>
              </LinearGradient>
            </MaskedView>
            <Text style={styles.text}> the new way</Text>
          </View>
        </Animated.View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center'
  },
  text: {
    fontSize: 30,
 fontFamily: 'Aeonik-Bold',
 fontWeight: 900,
    color: '#222',
    textAlign: 'center',
  },
  maskText: {
    fontSize: 30,
   fontFamily: 'Aeonik-Bold',
   fontWeight: 900,
    backgroundColor: 'transparent',
  },
  transparentText: {
    fontSize: 30,
    fontFamily: 'Aeonik-Bold',
    fontWeight: 900,
    opacity: 0,
  },
});
