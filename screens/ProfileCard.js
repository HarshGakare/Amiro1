import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
  TouchableOpacity,
  Dimensions,
} from 'react-native';
import Animated, { useAnimatedStyle } from 'react-native-reanimated';
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons';
import Entypo from '@expo/vector-icons/Entypo';
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import { LinearGradient } from 'expo-linear-gradient';
import { useFonts } from 'expo-font';

const { width, height } = Dimensions.get('window');

export default function ProfileCard({
  name,
  age,
  lastSeen,
  image,
  onLike,
  onDislike,
  onUndo,
  style,
  animatedOffsetX,
  animatedRotate,
}) {
  const [fontsLoaded] = useFonts({
    'Aeonik-Bold': require('../assets/fonts/AeonikTRIAL-Bold.otf'),
    'Aeonik-Regular': require('../assets/fonts/AeonikTRIAL-Regular.otf'),
    'Aeonik-Light': require('../assets/fonts/AeonikTRIAL-Light.otf'),
  });

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: animatedOffsetX?.value || 0 },
      { rotate: `${animatedRotate?.value || 0}deg` },
    ],
  }));

  return (
    <Animated.View style={[styles.card, style, animatedStyle]}>
      <View style={styles.imageWrapper}>
        <Image source={image} style={styles.image} resizeMode="cover" />
        <View style={styles.overlay}>
          <Text style={styles.name}>{name}</Text>
          <Text style={styles.age}>{age}</Text>
          <Text style={styles.lastSeen}>{lastSeen}</Text>
        </View>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity onPress={onUndo} style={styles.buttonNeutral}>
          <MaterialCommunityIcons name="arrow-left-top" size={28} color="#6F6F6F" />
        </TouchableOpacity>

        <LinearGradient
          colors={['#FF7777', '#FF0707']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientWrapper}
        >
          <TouchableOpacity onPress={onDislike} style={styles.buttonMain}>
            <Entypo name="cross" size={30} color="#BA0000" />
          </TouchableOpacity>
        </LinearGradient>

        <LinearGradient
          colors={['#716FF0', '#F1476F']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.gradientWrapper}
        >
          <TouchableOpacity onPress={onLike} style={styles.buttonMain}>
            <MaterialIcons name="thumb-up-off-alt" size={30} color="#fff" />
          </TouchableOpacity>
        </LinearGradient>
      </View>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  card: {
    width: '90%',
    height: height * 0.7,
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 10,
    alignSelf: 'center',
    shadowColor: '#000',
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 6,
    marginBottom: 30,
  },
  imageWrapper: {
    width: '95%',
    flex: 1,
    borderRadius: 16,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    // aspectRatio: 3 / 4, // Keeps the image proportion consistent
    borderRadius: 16,
  },
  overlay: {
    position: 'absolute',
    bottom: 16,
    left: 16,
  },
  name: {
    fontSize: 22,
    fontFamily: 'Aeonik-Bold',
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.7)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 6,
  },
  age: {
    fontSize: 18,
    fontFamily: 'Aeonik-Regular',
    color: '#fff',
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  lastSeen: {
    fontFamily: 'Aeonik-Regular',
    fontSize: 14,
    color: '#fff',
    marginTop: 4,
    textShadowColor: 'rgba(0,0,0,0.6)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 4,
  },
  buttons: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    width: '100%',
    paddingVertical: 10,
  },
  gradientWrapper: {
    borderRadius: 10,
    padding: 2,
  },
  buttonMain: {
    width: width * 0.25,
    height: height * 0.06,
    borderRadius: 10,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonNeutral: {
    width: width * 0.25,
    height: height * 0.06,
    borderRadius: 10,
    backgroundColor: '#E2E2E2',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
